const { pipeline } = require("@huggingface/transformers")
const MODEL_NAME = "Xenova/all-MiniLM-L6-v2";

let extractor = null;

const loadModel = async () => {
    if (!extractor) {
        console.log("Loading SBERT model...");

        extractor = await pipeline(
            "feature-extraction",
            MODEL_NAME
        );
        // sbert is sentenece transformer
        console.log("SBERT model loaded successfully.");
    }

    return extractor;
};

const generateEmbedding = async (text) => {
    const model = await loadModel();
    const output = await model(text, {
        pooling: "mean",
        normalize: true
    });

    return Array.from(output.data);
};

module.exports = { loadModel,generateEmbedding};