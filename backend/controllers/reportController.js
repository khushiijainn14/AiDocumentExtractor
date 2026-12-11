const mammoth = require("mammoth");
const path = require("path");
const { extractHeader } = require("../services/headerServices");
const { extractBoardCompany, extractBoardDirectors, findSignatoryDINs, extractWebsiteName } = require("../services/boardCompanyService");
const uploadReport = async (req, res) => {
    try{
        if(!req.file) {
            return res.status(400).json({ message: "No document uploaded." });
        }

        const extension = path.extname(req.file.originalname).toLowerCase();

        // Implemented for DOCX only
        if (extension !== ".docx") {
            return res.status(415).json({ message: "DOC files require conversion to DOCX first." });
        }

        //this will return a object which conatins two things one is value and other one is message
        const result = await mammoth.extractRawText({ path: req.file.path });
        // extractedText is a string 
        const extractedText = result.value;
        // in this value is a string which will conatins html data
        const htmlResult = await mammoth.convertToHtml({ path: req.file.path });

        // Extract company details from document header
        const headerData = await extractHeader(req.file.path);
        const headerDetails = headerData.Board_company[0];

        let bodyDetails = { "company name": "", cin: "", type: "" };

        if (!headerDetails["company name"] || !headerDetails.cin || !headerDetails.type) {
            bodyDetails = extractBoardCompany(extractedText).Board_company[0];
        }

        const boardCompany = {
            Board_company: [
                {
                    "company name": headerDetails["company name"] || bodyDetails["company name"],
                    cin: headerDetails.cin || bodyDetails.cin,
                    type: headerDetails.type || bodyDetails.type
                }
            ]
        };
        const directorData = extractBoardDirectors(htmlResult.value);
        const signatoryData = findSignatoryDINs(extractedText);
        const companyName = boardCompany.Board_company[0]["company name"];
        const websiteData =await extractWebsiteName(extractedText, companyName);
        
        return res.status(200).json({
            success: true,
            message: "Board Report information extracted successfully!",
            data: {
                boardreporttext: [
                    {
                        ...boardCompany,
                        ...directorData
                    }
                ],
                signatory_details: signatoryData,
                websitename:websiteData.websitename
            },
            debug: {
                headerText: headerData.headerText,
                extractedText,
                potentialWebsites: websiteData.websitename,
                classifiedWebsites,
                mammothMessages: result.messages
            }
        });

    } catch (error) {
        console.error("Document extraction error:", error);

        return res.status(500).json({
            message: "Something went wrong during document extraction.",
            error: error.message
        });
    }
};

module.exports = { uploadReport };
