const cosineSimilarity = (vectorA, vectorB) => {
    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];
        magnitudeA += vectorA[i] * vectorA[i];
        magnitudeB += vectorB[i] * vectorB[i];
    }

    const denominator = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);
    if (denominator === 0) return 0;
    return dotProduct / denominator;
};

const findRelevantBlocks = (
    targetEmbedding,
    embeddedBlocks,
    topK = 5
) => {
    return embeddedBlocks
        .map(block => ({
            blockId: block.blockId,
            blockIndex: block.blockIndex,
            type: block.type,
            content: block.content,
            score: cosineSimilarity(targetEmbedding, block.embedding)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topK);
};

module.exports = {cosineSimilarity,findRelevantBlocks};