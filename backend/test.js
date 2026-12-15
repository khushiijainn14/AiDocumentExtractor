const mammoth = require("mammoth");
const { cleanHtml } = require("./services/documentCleaning");
const processDocument = require("./services/documentProcessor");
const { generateBlockEmbeddings } = require("./services/blockEmbeddingService");
const { generateTargetEmbeddings } = require("./services/targetEmbeddingService");
const { matchAllTargets } = require("./services/targetMatchingService");

const run = async () => {
    const filePath = "./uploads/8c8d6b03-b7b2-421c-9227-5f7f70c4e4fd.docx";

    const raw = await mammoth.extractRawText({ path: filePath });
    const html = await mammoth.convertToHtml({ path: filePath });
    const cleanedHtml = cleanHtml(html.value);
    const processedDocument = processDocument({ cleanedHtml });
    const embeddedDocument = await generateBlockEmbeddings(processedDocument);
    const embeddedTargets = await generateTargetEmbeddings();
    const matchingResults = matchAllTargets(embeddedTargets, embeddedDocument.blocks, 5);

    // console.log("Processed Blocks:", processedDocument);
    // console.log("Block Embeddings:", embeddedDocument);
    // console.log("Target Embeddings:", embeddedTargets);
    // console.log("Matching Results:");
    console.dir(matchingResults, { depth: null });
};

run().catch(console.error);
