
const extractionSchema = require("../config/extractionSchema");
const { generateEmbedding } = require("./embeddingService");

// Recursively collect targets from the extraction schema
const collectSchemaTargets = (
    schema,
    currentPath = "",
    targets = []
) => {
    if (!schema) return targets;

    // Handle arrays
    if (schema.type === "array") {
        collectSchemaTargets(
            schema.items,
            `${currentPath}[]`,
            targets
        );
        return targets;
    }

    // Handle objects
    if (schema.type === "object" && schema.properties) {
        for (const [key, value] of Object.entries(schema.properties)) {
            const nextPath = currentPath
                ? `${currentPath}.${key}`
                : key;

            collectSchemaTargets(value, nextPath, targets);
        }

        return targets;
    }

    // Handle individual fields
    targets.push({
        targetKey: currentPath,
        contentType: schema.type,
        description: schema.description
    });

    return targets;
};

// Generate embeddings for all schema targets
const generateTargetEmbeddings = async () => {
    const targets = collectSchemaTargets(extractionSchema);

    const embeddedTargets = [];

    for (const target of targets) {
        const embedding = await generateEmbedding(
            target.description
        );

        embeddedTargets.push({
            ...target,
            embedding
        });
    }

    console.log(`Total embedded targets: ${embeddedTargets.length}`);

    return embeddedTargets;
};

module.exports = {
    generateTargetEmbeddings,
    collectSchemaTargets
};
