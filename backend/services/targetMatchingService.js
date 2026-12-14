const { findRelevantBlocks } = require("./similarityService");

const matchAllTargets = (
    embeddedTargets,
    embeddedBlocks,
    topK = 5
) => {
    const matchingResults = {};

    for (const target of embeddedTargets) {
        const relevantBlocks = findRelevantBlocks(
            target.embedding,
            embeddedBlocks,
            topK
        );

        matchingResults[target.targetKey] = {
            description: target.description,
            relevantBlocks
        };
    }

    return matchingResults;
};

module.exports = { matchAllTargets };