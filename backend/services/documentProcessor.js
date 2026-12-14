
const cheerio = require("cheerio");

const processDocument = ({ cleanedText = "", cleanedHtml = "" }) => {
    const $ = cheerio.load(cleanedHtml);
    const blocks = [];
    // Extract table data
    const extractTable = (tableElement) => {
        const rows = [];
        $(tableElement).find("tr").each((index, row) => {
            // Ignore rows belonging to nested tables
            if ($(row).closest("table")[0] !== tableElement) {
                return;
            }
            const cells = [];
            $(row).children("th, td").each((index, cell) => {
                cells.push($(cell).text().trim());
            });

            if (cells.length > 0) {
                rows.push(cells);
            }
        });

        return rows;
    };

    // Recursively traverse HTML elements
    const traverseDocument = (parent) => {

        $(parent).children().each((index, element) => {
            const node = $(element);
            const tagName = element.tagName?.toLowerCase();

            // Skip unnecessary elements
            if (["script", "style"].includes(tagName)) {
                return;
            }

            // Handle tables
            if (tagName === "table") {
                const tableData = extractTable(element);

                if (tableData.length > 0) {
                    blocks.push({
                        blockId: `block_${blocks.length}`,
                        blockIndex: blocks.length,
                        type: "table",
                        content: tableData
                    });
                }

                return;
            }

            // Handle paragraphs and headings
            if (/^(p|h1|h2|h3|h4|h5|h6)$/.test(tagName)) {
                const content = node.text().trim();

                if (content) {
                    blocks.push({
                        blockId: `block_${blocks.length}`,
                        blockIndex: blocks.length,
                        type: tagName === "p" ? "paragraph" : "heading",
                        content
                    });
                }

                return;
            }

            // Visit nested elements
            traverseDocument(element);
        });
    };

    traverseDocument($("body")[0]);
    return {
        totalBlocks: blocks.length,
        blocks
    };
};

module.exports = processDocument;
