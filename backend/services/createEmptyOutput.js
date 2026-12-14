
const extractionSchema = require("../config/extractionSchema.js");

const createEmptyOutput = (schema) => {
    if (schema.type === "object") {
        const output = {};

        for (const [key, value] of Object.entries(schema.properties || {})) {
            output[key] = createEmptyOutput(value);
        }

        return output;
    }

    if (schema.type === "array") {
        return [];
    }

    if (schema.type === "string") {
        return "";
    }

    if (schema.type === "number") {
        return 0;
    }

    if (schema.type === "boolean") {
        return false;
    }

    return null;
};

module.exports = () => createEmptyOutput(extractionSchema);
