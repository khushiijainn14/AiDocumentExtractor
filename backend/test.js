const mammoth = require("mammoth");
const path = require("path");
const fs = require("fs");
const { documentCleaning, parseDocumentHTML, createDocumentChunks, generateEmbeddings } = require("./services/documentProcessor.js");
const { getRetrievalQueries, generateRetrievalEmbeddings } = require("./services/retrievalService.js");

const run = async () => {
    const filePath = "./uploads/8c8d6b03-b7b2-421c-9227-5f7f70c4e4fd.docx";
    const html = await mammoth.convertToHtml({ path: filePath });
    const cleanedHtml = documentCleaning(html.value);
    const parsedDocument = parseDocumentHTML(cleanedHtml);
    const chunkedDocument = await createDocumentChunks(parsedDocument);
    const embeddedChunks = await generateEmbeddings(chunkedDocument);
    // console.log(cleanedHtml);
    // console.log(parsedDocument);
    // console.log(chunkedDocument);
    // console.log(embeddedChunks);

    // const blueprintPath = path.join(__dirname, "config/schema.json");
    // const blueprint = JSON.parse(fs.readFileSync(blueprintPath, "utf-8"));
    // const queries = getRetrievalQueries(blueprint);
    // console.log(queries);
    // const retrievalData = await generateRetrievalEmbeddings(blueprint);
    // console.log(retrievalData);
};

run().catch(console.error);
