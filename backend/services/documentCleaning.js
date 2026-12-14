const cheerio = require("cheerio");

const cleanRawText = (text = "") => {
    return String(text)
        .normalize("NFC")
        // Remove BOM and zero-width characters
        .replace(/[\uFEFF\u200B-\u200D]/g, "")
        // Replace non-breaking spaces
        .replace(/\u00A0/g, " ")
        // Normalize line endings
        .replace(/\r\n?/g, "\n")
        // Remove unwanted control characters
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
        // Remove extra spaces and tabs
        .replace(/[ \t]+/g, " ")
        // Remove spaces at the beginning and end of lines
        .split("\n")
        .map(line => line.trim())
        .join("\n")
        // Keep maximum two consecutive blank lines
        .replace(/\n{3,}/g, "\n\n")
        .trim();
};

const cleanHtml = (html = "") => {
    const $ = cheerio.load(html, {
        decodeEntities: false
    });
    // Remove unnecessary elements
    $("script, style").remove();
    // Normalize text inside HTML elements
    $("*").contents().each((index, element) => {
        if (element.type === "text") {
            element.data = element.data
                .replace(/\u00A0/g, " ")
                .replace(/[\u200B-\u200D\uFEFF]/g, "")
                .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
                .replace(/[ \t]+/g, " ");
        }
    });
    // Remove empty paragraphs, but preserve table cells
    $("p").each((index, element) => {
        const hasText = $(element).text().trim().length > 0;
        const hasImage = $(element).find("img").length > 0;
        if (!hasText && !hasImage) {
            $(element).remove();
        }
    });
    return $("body").html() || $.root().html() || "";
};

module.exports = {cleanRawText,cleanHtml};
