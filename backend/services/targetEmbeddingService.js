const extractionSchema = require("../config/extractionSchema.js");
const { generateEmbedding } = require("./embeddingService");

const generateTargetEmbeddings = async () => {
    const embeddedTargets = [];

    for (const [key, target] of Object.entries(extractionSchema)) {
        const embedding = await generateEmbedding(target.description);

        embeddedTargets.push({
            targetKey: key,
            description: target.description,
            contentType: target.contentType,
            embedding
        });
    }

    return embeddedTargets;
};

module.exports = { generateTargetEmbeddings };