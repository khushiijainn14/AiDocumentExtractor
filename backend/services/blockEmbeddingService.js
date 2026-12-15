//Generates document block embeddings
const { generateEmbedding } = require("./embeddingService");

const generateBlockEmbeddings = async (processedDocument) => {
    if (!processedDocument || !Array.isArray(processedDocument.blocks)) {
        throw new Error("Invalid processedDocument: blocks array is missing.");
    }

    const embeddedBlocks = [];

    for (const block of processedDocument.blocks) {
        // this is will handle both text and table blocks 
        //const block = {
        //   content: [
        //     ["Name", "Age", "City"],
        //     ["Alice", 30, "Paris"],
        //     ["Bob", 25, "Tokyo"]
        //   ]
        // };
        // OUTPUT WILL BE-- Name | Age | City
        // Alice | 30 | Paris
        // Bob | 25 | Tokyo
        const text = Array.isArray(block.content) ? block.content.map(row => row.join(" | ")).join("\n") : block.content;
        const embedding = await generateEmbedding(text);

        embeddedBlocks.push({
            blockId: block.blockId,
            blockIndex: block.blockIndex,
            type: block.type,
            content: block.content,
            embedding
        });
    }
    console.log(`Total embedded blocks: ${embeddedBlocks.length}`);
    return {totalBlocks: embeddedBlocks.length, blocks: embeddedBlocks};
};

module.exports = { generateBlockEmbeddings };
