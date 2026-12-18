const { getEmbeddingModel } = require("./documentProcessor.js");
const pool = require("../config/db");
const { pipeline } = require("@huggingface/transformers");
const MODEL_ID = "onnx-community/Qwen2.5-0.5B-Instruct";
let generatorPromise = null;

async function generateQueryEmbedding(query) {
    if (!query || typeof query !== "string") {
        throw new Error("A valid query is required");
    }
    const model = await getEmbeddingModel();
    const output = await model(query, {
        pooling: "mean",
        normalize: true
    });
    return Array.from(output.data);
}

function getRetrievalQueries(blueprint) {
   if (!blueprint || !Array.isArray(blueprint.fields)) {
        throw new Error("Invalid schema: fields array is required");
    }

    return blueprint.fields.map(field => ({
        fieldId: field.field_id,
        outputPath: field.output_path,
        type: field.type,
        queryText: field.query
    }));
}

//query embedding
async function generateRetrievalEmbeddings(blueprint) {
    const queries = getRetrievalQueries(blueprint);
    const embeddings = await Promise.all(
        queries.map(async (query) => {
            const embedding = await generateQueryEmbedding(query.queryText);
            return {
                ...query,
                embedding
            };
        })
    );
    return embeddings;
}

// will search the query embedding in the vector db and extract the context for the prompt
async function retrieveContext(documentId, queryEmbedding, limit = 5) {

    if (!documentId) {
        throw new Error("Document ID is required");
    }

    if (
        !Array.isArray(queryEmbedding) ||
        queryEmbedding.length !== 384 ||
        !queryEmbedding.every(Number.isFinite)
    ) {
        throw new Error("Invalid query embedding");
    }

    if (!Number.isInteger(limit) || limit <= 0) {
        throw new Error("Limit must be a positive integer");
    }

    const vectorString = `[${queryEmbedding.join(",")}]`;

    const sql = `
        SELECT
            id,
            chunk_text,
            embedding <=> $2::vector AS distance
        FROM document_embeddings
        WHERE document_id = $1
        ORDER BY embedding <=> $2::vector
        LIMIT $3
    `;

    const result = await pool.query(sql, [
        documentId,
        vectorString,
        limit
    ]);

    return result.rows;
}

// load model
async function getLLM() {
    if (!generatorPromise) {
        generatorPromise = (async () => {
            console.log("Loading local Hugging Face LLM...");

            const generator = await pipeline(
                "text-generation",
                MODEL_ID,
                {
                    dtype: "q4"
                }
            );

            console.log("LLM loaded successfully.");

            return generator;
        })();
    }

    try {
        return await generatorPromise;
    } catch (error) {
        generatorPromise = null;
        throw error;
    }
}

//prompt
async function generateResponse(schemaFields, contextResults) {

    if (!Array.isArray(schemaFields)) {
        throw new Error("Schema fields must be an array");
    }

    if (!Array.isArray(contextResults)) {
        throw new Error("Context results must be an array");
    }

    const model = await getLLM();

    const messages = [
        {
            role: "system",
            content: `
You are an expert document information extraction assistant.

Extract information using only the supplied document context.

RULES:
1. Use only the retrieved context.
2. Never invent information.
3. Match each extracted value to its field_id.
4. Follow the output_path and expected type.
5. Extract all relevant records for array fields.
6. If information is unavailable, return an empty value.
7. Return a valid JSON object only.
8. Use field_id as the JSON key.
9. Do not include explanations or Markdown.
`
        },
        {
            role: "user",
            content: `
SCHEMA FIELDS:
${JSON.stringify(schemaFields, null, 2)}

RETRIEVED CONTEXT:
${JSON.stringify(contextResults, null, 2)}

Extract the requested fields.

Return the result in this format:
{
    "field_id": "extracted value"
}

Return only the extracted fields belonging to this batch.
`
        }
    ];

    const result = await model(messages, {
        max_new_tokens: 2048,
        do_sample: false
    });

    return result[0].generated_text.at(-1).content;
}
// send prompt to model and get response
function parseGeneratedJSON(generatedText) {
    if (typeof generatedText !== "string") {
        throw new Error("LLM response must be a string");
    }

    const cleanedText = generatedText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

    let parsedJSON;

    try {
        parsedJSON = JSON.parse(cleanedText);
    } catch (error) {
        throw new Error("LLM generated invalid JSON");
    }

    if (
        parsedJSON === null ||
        typeof parsedJSON !== "object" ||
        Array.isArray(parsedJSON)
    ) {
        throw new Error("LLM response must be a JSON object");
    }

    return parsedJSON;
}
module.exports = { generateQueryEmbedding,getRetrievalQueries,generateRetrievalEmbeddings,retrieveContext,generateResponse,getLLM,parseGeneratedJSON };

    