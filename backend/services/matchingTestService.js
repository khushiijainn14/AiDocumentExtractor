const { generateBlockEmbeddings } = require("./blockEmbeddingService");
const { generateTargetEmbeddings } = require("./targetEmbeddingService");
const { matchAllTargets } = require("./targetMatchingService");

const testMatching = async (processedDocument) => {
    console.log("Generating document embeddings...");

    const embeddedDocument =
        await generateBlockEmbeddings(processedDocument);

    console.log("Generating target embeddings...");

    const embeddedTargets =
        await generateTargetEmbeddings();

    console.log("Matching targets with document blocks...");

    const results = matchAllTargets(
        embeddedTargets,
        embeddedDocument.blocks,
        5
    );

    return results;
};

module.exports = { testMatching };