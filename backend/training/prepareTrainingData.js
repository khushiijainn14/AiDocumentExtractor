const trainingData = require("./domainTraningData");
const path = require("path");
const LABELS = {
    O: 0,
    "B-DOMAIN": 1,
    "I-DOMAIN": 2
};

const prepareTrainingData = async () => {
    const { Tokenizer } = await import("tokenizers");
    const tokenizer = await Tokenizer.fromFile(path.join(__dirname, "tokenizer.json"));
    const preparedData = [];

    for (const item of trainingData) {
        const encoding = await tokenizer.encode(item.text);
        const inputIds = encoding.getIds();
        const offsets = encoding.getOffsets();
        const specialTokensMask = encoding.getSpecialTokensMask();

        // Initially assign O to every token
        const labels = offsets.map(([start, end], i) => {

            // Ignore special tokens
            if (specialTokensMask[i] === 1 || start === end) {
                return -100;
            }

            return LABELS.O;
        });

        // Check every token against our domain positions
        for (let i = 0; i < offsets.length; i++) {

            const [tokenStart, tokenEnd] = offsets[i];

            if (labels[i] === -100) continue;

            const entityIndex = item.entities.findIndex(entity =>
                tokenStart < entity.end &&
                tokenEnd > entity.start
            );

            // Token does not belong to a domain
            if (entityIndex === -1) continue;

            const entity = item.entities[entityIndex];

            // Check if the previous token belongs to the same domain
            const previousTokenIsSameDomain =
                i > 0 &&
                offsets[i - 1][0] < entity.end &&
                offsets[i - 1][1] > entity.start &&
                specialTokensMask[i - 1] !== 1 &&
                offsets[i - 1][0] !== offsets[i - 1][1];

            labels[i] = previousTokenIsSameDomain
                ? LABELS["I-DOMAIN"]
                : LABELS["B-DOMAIN"];
        }

        // Store prepared data
        preparedData.push({
            input_ids: inputIds,
            attention_mask: encoding.getAttentionMask(),
            labels
        });
    }

    return preparedData;
};

module.exports = prepareTrainingData;
