const mammoth = require("mammoth");
const path = require("path");
const { cleanRawText, cleanHtml } = require("../services/documentCleaning");
const processDocument = require("../services/documentProcessor");
// const { testMatching } = require("../services/matchingTestService");
const uploadReport = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No document uploaded." });
        }
        const extension = path.extname(req.file.originalname).toLowerCase();

        if (extension !== ".docx") {
            return res.status(415).json({ message: "Only DOCX files are supported." });
        }

        const rawText = await mammoth.extractRawText({ path: req.file.path });
        // result will return an object with two properties one is value and other is messages
        const htmlContent = await mammoth.convertToHtml({ path: req.file.path });
        const cleanedExtractedText = cleanRawText(rawText.value);
        const cleanedHtmlContent = cleanHtml(htmlContent.value);

        const processedDocument = processDocument({ cleanedHtml: cleanedHtmlContent });
        // const matchingResults = await testMatching(processedDocument);

        return res.status(200).json({ success: true, data: {processedDocument } });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Document extraction failed." });
    }
};

module.exports = { uploadReport };
