//Loads the embedding model
const { pipeline } = require("@huggingface/transformers")
const MODEL_NAME = "Xenova/all-MiniLM-L6-v2";
//all-MiniLM-L6-v2 is one of the most popular models from the Sentence-Transformers (SBERT) project
let extractor = null;

const loadModel = async () => {
    if (!extractor) {
        // console.log("Loading SBERT model...");
        extractor = await pipeline(
            "feature-extraction",
            MODEL_NAME
        );
        // console.log("SBERT model loaded successfully.");
    }
    return extractor;
};

const generateEmbedding = async (text) => {
     if (typeof text !== "string" || text.trim() === "") {
        throw new Error(`generateEmbedding got invalid text: ${JSON.stringify(text)} (type: ${typeof text})`);
    }
    const model = await loadModel();
    //the output is always 384 numbers, whether the input is one word or a full paragraph. This is what makes vectors comparable.
    const output = await model(text, {
        pooling: "mean",
        normalize: true //each vecor has a length 1 for easier comparison. This is called cosine similarity, mostly between about -0.2 and 0.2.
    }); 

    return Array.from(output.data);
};

module.exports = { loadModel,generateEmbedding};