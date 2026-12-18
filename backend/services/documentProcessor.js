const cheerio = require("cheerio");
const { RecursiveCharacterTextSplitter}=require("@langchain/textsplitters");
const { pipeline } = require("@huggingface/transformers");
const MODEL_NAME = "Xenova/all-MiniLM-L6-v2";
const pool=require("../config/db.js");

const BLOCK_TAGS = {
    headings: ["h1", "h2", "h3", "h4", "h5", "h6"],
    paragraphs: ["p"],
    tables: ["table"],
    lists: ["ul", "ol"],
    quotes: ["blockquote"]
};
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 2000,
    chunkOverlap: 200,
    separators: ["\n\n", "\n", " ", ""]
});

const EMBEDDING_CONFIG = {
    batchSize: 8,
    pooling: "mean",
    normalize: true
};

let embeddingModel = null;

// cleaning data
function documentCleaning(html) {
    const $ = cheerio.load(html);
    $("script, style, noscript, iframe").remove();

    $("*").contents().each((_, node) => {
        if (node.type === "comment") {
            $(node).remove();
        }
    });

    $("body").find("*").addBack().contents().each((_, node) => {
        if (node.type === "text") {
            node.data = node.data
                .replace(/\u00A0/g, " ")
                .replace(/[ \t]+/g, " ");
        }
    });

    $("p").each((_, element) => {
        const text = $(element).text().trim();
        const hasMeaningfulContent = $(element).find(
            "img, table, br"
        ).length > 0;
        if (!text && !hasMeaningfulContent) {
            $(element).remove();
        }
    });

    $("span").each((_, element) => {
        const text = $(element).text().trim();
        if (!text && $(element).children().length === 0) {
            $(element).remove();
        }
    });
    return $("body").html() || "";
}

//parsing document
function parseDocumentHTML(cleanedhtml) {
    const $ = cheerio.load(cleanedhtml);

    const blocks = [];
    let blockId = 1;

    function createBlock(element) {
        const tag = element.tagName.toLowerCase();
        const $element = $(element);

        const text = $element.text()
            .replace(/\s+/g, " ")
            .trim();

        if (!text) return null;

        let type = "paragraph";
        let level = null;

        if (BLOCK_TAGS.headings.includes(tag)) {
            type = "heading";
            level = Number(tag.substring(1));
        } else if (BLOCK_TAGS.tables.includes(tag)) {
            type = "table";
        } else if (BLOCK_TAGS.lists.includes(tag)) {
            type = "list";
        } else if (BLOCK_TAGS.quotes.includes(tag)) {
            type = "blockquote";
        }

        return {
            id: blockId++,
            type,
            tag,
            level,
            text,
            html: $.html(element)
        };
    }

    function walk(element) {
        $(element).contents().each((_, node) => {
            if (node.type !== "tag") return;

            const tag = node.tagName.toLowerCase();

            const isBlock = [
                ...BLOCK_TAGS.headings,
                ...BLOCK_TAGS.paragraphs,
                ...BLOCK_TAGS.tables,
                ...BLOCK_TAGS.lists,
                ...BLOCK_TAGS.quotes
            ].includes(tag);

            if (isBlock) {
                const block = createBlock(node);

                if (block) {
                    blocks.push(block);
                }

                return;
            }

            walk(node);
        });
    }

    walk($.root());

    return blocks;
}

// chunking data
async function createDocumentChunks(blocks) {
    const chunks = [];
    let currentChunk = [];
    let currentSize = 0;
    let chunkId = 1;
    const headingPath = [];
    const TARGET_SIZE = 2000;

    function getSectionPath() {
        return headingPath.filter(Boolean);
    }

    function saveChunk() {
        if (currentChunk.length === 0) return;
        const sectionPath = getSectionPath();
        const content = [
            ...sectionPath,
            ...currentChunk.map(block => block.text)
        ].join("\n\n");
        chunks.push({
            id: chunkId++,
            sectionPath,
            content,
            blocks: currentChunk,
            charCount: content.length
        });
        currentChunk = [];
        currentSize = 0;
    }

    function addBlock(block) {
        const blockSize = block.text.length;
        if(
            currentChunk.length > 0 &&
            currentSize + blockSize > TARGET_SIZE
        ) {
            saveChunk();
        }
        currentChunk.push(block);
        currentSize += blockSize;
    }

    for (const block of blocks) {
        if (block.type === "heading") {
            saveChunk();
            const level = block.level;
            headingPath.length = level - 1;
            headingPath[level - 1] = block.text;
            continue;
        }

        if (
            block.type === "paragraph" &&
            block.text.length > TARGET_SIZE
        ) {
            saveChunk();
            const splitTexts = await splitter.splitText(block.text);
            for (let i = 0; i < splitTexts.length; i++) {
                addBlock({
                    ...block,
                    text: splitTexts[i],
                    sourceBlockId: block.id,
                    part: i + 1,
                    totalParts: splitTexts.length
                });
            }
            continue;
        }
        addBlock(block);
    }
    saveChunk();
    return chunks;
}

//loding embedding model
async function getEmbeddingModel() {
    if (!embeddingModel) {
        embeddingModel = await pipeline(
            "feature-extraction",
            MODEL_NAME
        );
    }
    return embeddingModel;
}

// embedding data
async function generateEmbeddings(chunks) {
    if (!Array.isArray(chunks)) {
        throw new TypeError("Chunks must be an array");
    }
    if (chunks.length === 0) {
        return [];
    }
    const model = await getEmbeddingModel();
    const embeddedChunks = [];
    const batchSize = EMBEDDING_CONFIG.batchSize;
    for (let i = 0; i < chunks.length; i += batchSize) {
        const batch = chunks.slice(i, i + batchSize);
        const texts = batch.map(chunk => chunk.content);
        try {
            const output = await model(texts, {
                pooling: EMBEDDING_CONFIG.pooling,
                normalize: EMBEDDING_CONFIG.normalize
            });
         const vectors = output.tolist();
            if (vectors.length !== batch.length) {
                throw new Error("Embedding count does not match batch size");
            }
            batch.forEach((chunk, index) => {
                const embedding = vectors[index];
                if (
                    embedding.length !== 384 ||
                    !embedding.every(Number.isFinite)
                ) {
                    throw new Error(
                        `Invalid embedding for chunk ${chunk.id}`
                    );
                }
                embeddedChunks.push({
                    ...chunk,
                    embedding,
                    embeddingModel: MODEL_NAME
                });
            });
        } catch (error) {
            throw new Error(
                `Embedding failed for batch starting at index ${i}: ${error.message}`
            );
        }
    }
    return embeddedChunks;
}


// store embeddings in vector database
async function storeEmbeddings(documentId, embeddedChunks) {
    if (!Array.isArray(embeddedChunks)) {
        throw new TypeError("Embedded chunks must be an array");
    }
    if (embeddedChunks.length === 0) {
        return {
            insertedCount: 0,
            message: "No embeddings to store"
        };
    }
    const client = await pool.connect();
    try {
        await client.query("BEGIN");
        const query = `
            INSERT INTO document_embeddings
            (document_id, chunk_text, embedding)
            VALUES ($1, $2, $3::vector)
        `;
        for (const chunk of embeddedChunks) {
            if (
                !chunk.content ||
                !Array.isArray(chunk.embedding) ||
                chunk.embedding.length !== 384 ||
                !chunk.embedding.every(Number.isFinite)
            ) {
                throw new Error(`Invalid embedding for chunk: ${chunk.id}`);
            }
            const vectorString = `[${chunk.embedding.join(",")}]`;
            await client.query(query, [
                documentId,
                chunk.content,
                vectorString
            ]);
        }
        await client.query("COMMIT");
        return {
            insertedCount: embeddedChunks.length,
            message: "Embeddings stored successfully"
        };
    } catch (error) {
        await client.query("ROLLBACK");
         throw error;
    } finally {
        client.release();
    }
}

module.exports= { parseDocumentHTML,documentCleaning,createDocumentChunks,generateEmbeddings, getEmbeddingModel, storeEmbeddings};

