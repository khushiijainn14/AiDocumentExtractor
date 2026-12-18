const mammoth = require("mammoth");
const path = require("path");
const fs = require("fs");
const {documentCleaning,parseDocumentHTML, createDocumentChunks,generateEmbeddings, storeEmbeddings}=require("../services/documentProcessor.js");
const { generateRetrievalEmbeddings,retrieveContext,generateResponse,parseGeneratedJSON}=require("../services/retrievalService.js");

const uploadReport = async (req, res) => {
    const documentId = req.documentId;
    try{
        if(!req.file){
            return res.status(400).json({
                message: "No document uploaded."
            });
        }
        const extension = path.extname(req.file.originalname).toLowerCase();
        if(extension !== ".docx") {
            return res.status(415).json({message: "Only DOCX files are supported."});
        }
        const htmlContent = await mammoth.convertToHtml({path: req.file.path});
        const cleanedHtml = documentCleaning(htmlContent.value);
        const parsedDocument = parseDocumentHTML(cleanedHtml);
        const chunkedDocument = await createDocumentChunks(parsedDocument);
        const embeddedChunks = await generateEmbeddings(chunkedDocument);
        await storeEmbeddings(documentId, embeddedChunks);

        const blueprintPath = path.join(__dirname, "../config/schema.json");
        const blueprint = JSON.parse(fs.readFileSync(blueprintPath, "utf-8"));
        const embeddedQueries = await generateRetrievalEmbeddings(blueprint);
        const contextResults = [];
        for(const query of embeddedQueries) {
            const results = await retrieveContext(documentId,query.embedding, 5);
            contextResults.push({
                fieldId: query.fieldId,
                outputPath: query.outputPath,
                type: query.type,
                queryText: query.queryText,

                context: results.map(item => ({
                    text: item.chunk_text,
                    distance: Number(item.distance)
                }))
            });
        }

        const BATCH_SIZE = 5;
        const extractedFields = {};
        for(let i = 0;i < embeddedQueries.length;i += BATCH_SIZE){
            const queryBatch = embeddedQueries.slice(i,i + BATCH_SIZE);
            const schemaBatch = queryBatch.map(query => ({
                fieldId: query.fieldId,
                outputPath: query.outputPath,
                type: query.type,
                queryText: query.queryText
            }));

            const contextBatch = contextResults.filter(context =>
                queryBatch.some(query => query.fieldId === context.fieldId)
            );
            console.log(`Processing batch ${Math.floor(i / BATCH_SIZE) + 1}`);
            const generatedData = await generateResponse(schemaBatch,contextBatch);
            const parsedBatch = parseGeneratedJSON(generatedData);
            Object.assign(extractedFields, parsedBatch);
        }

        return res.status(200).json({success: true,message: "Document processed successfully.",extractedJSON: extractedFields});
    }catch(error) {
        console.error(error);
        return res.status(500).json({ success: false,message: "Document extraction failed."});
    }
};

module.exports = { uploadReport };
