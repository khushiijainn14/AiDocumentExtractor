const path = require("path");
const mammoth = require("mammoth");
const { cleanRawText, cleanHtml } = require("./services/documentCleaning");
const processDocument = require("./services/documentProcessor");
const { testMatching } = require("./services/matchingTestService");

const run = async () => {
    try {
        const filePath = path.join(
            __dirname,
            "uploads",
            "37ededb9-70ca-4f00-8259-24ba9aa90f10.docx"
        );

        // Step 1: Extract text and HTML using Mammoth
        const rawResult = await mammoth.extractRawText({ path: filePath });
        const htmlResult = await mammoth.convertToHtml({ path: filePath });

        // Step 2: Clean extracted content
        const cleanedExtractedText = cleanRawText(rawResult.value);
        const cleanedHtmlContent = cleanHtml(htmlResult.value);

        // Step 3: Convert document into structured blocks
        const processedDocument = processDocument({
            cleanedText: cleanedExtractedText,
            cleanedHtml: cleanedHtmlContent
        });

        console.log("Total blocks:", processedDocument.totalBlocks);

        // Step 4: Generate embeddings and match targets
        const results = await testMatching(processedDocument);

        console.log(JSON.stringify(results, null, 2));

    } catch (error) {
        console.error(error);
    }
};

run();
