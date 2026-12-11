const fs = require("fs/promises");
const JSZip = require("jszip");
const { XMLParser } = require("fast-xml-parser");

const parser = new XMLParser({
    preserveOrder: true,
    ignoreAttributes: true,
    trimValues: false
});

const CIN_REGEX = /\b[UL]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b/gi;

const COMPANY_TYPE_CODES = {
    PTC: "Private",
    PLC: "Public",
    GOI: "",
    SGC: "",
    FTC: "Private",
    FLC: "Public",
    ULT: "Private",
    ULL: "Public",
    GAT: "Private",
    GAP: "Public",
    NPL: ""
};

const COMPANY_SUFFIX = /\b(?:ONE\s+PERSON\s+COMPANY|OPC|PRIVATE\s+LIMITED|PRIVATE\s+LTD\.?|PVT\.?\s*LIMITED|PVT\.?\s*LTD\.?|PUBLIC\s+LIMITED|LIMITED|LTD\.?)\b/i;

const LABEL_REGEX = /(?:Name\s+of\s+the\s+Company|Company\s+Name|Name\s+of\s+Company)\s*[:\-]\s*(.+)/gi;


const findSuffixCandidates = (documentText) => {
    const lines = documentText.split(/\r?\n/);

    return lines.map(line => line.trim()).filter(line => COMPANY_SUFFIX.test(line));
};


const findLabelCandidates = (documentText) => {
    return [...documentText.matchAll(LABEL_REGEX)].map(match => match[1].trim());
};


const getFinalCompanyName = (documentText) => {
    const suffixCandidates = findSuffixCandidates(documentText);
    const labelCandidates = findLabelCandidates(documentText);

    if (suffixCandidates.length > 0) {
        return suffixCandidates[0];
    }

    if (labelCandidates.length > 0) {
        return labelCandidates[0];
    }

    return "";
};


const extractCIN = (documentText) => {
    const matches = documentText.matchAll(CIN_REGEX);

    for (const match of matches) {
        const beforeCIN = documentText.slice(
            Math.max(0, match.index - 120),
            match.index
        );

        if (/CIN|Corporate Identity Number/i.test(beforeCIN)) {
            return match[0].toUpperCase();
        }
    }

    return "";
};


const extractCompanyType = (cin) => {
    if (!cin || !new RegExp(CIN_REGEX.source, "i").test(cin)) {
        return "";
    }

    const normalizedCIN = cin.trim().toUpperCase();
    const companyCode = normalizedCIN.slice(12, 15);

    return COMPANY_TYPE_CODES[companyCode] ?? "";
};


const getParagraphText = (node) => {
    const textParts = [];

    const collectText = (item) => {
        if (Array.isArray(item)) {
            item.forEach(collectText);
            return;
        }

        if (!item || typeof item !== "object") {
            return;
        }

        for (const [key, value] of Object.entries(item)) {
            if (key === "#text") {
                textParts.push(value);
            } else {
                collectText(value);
            }
        }
    };

    const findTextNodes = (item) => {
        if (Array.isArray(item)) {
            item.forEach(findTextNodes);
            return;
        }

        if (!item || typeof item !== "object") {
            return;
        }

        for (const [key, value] of Object.entries(item)) {
            if (key === "w:t" || key.endsWith(":t")){
                collectText(value);
            } else {
                findTextNodes(value);
            }
        }
    };

    findTextNodes(node);

    return textParts.join("");
};


const extractParagraphs = (xmlObject) => {
    const paragraphs = [];

    const findParagraphs = (node) => {
        if (Array.isArray(node)) {
            node.forEach(findParagraphs);
            return;
        }

        if (!node || typeof node !== "object") {
            return;
        }

        for(const [key, value] of Object.entries(node)) {
            if(key === "w:p" || key.endsWith(":p")){
                paragraphs.push(getParagraphText(value));
            }else{
                findParagraphs(value);
            }
        }
    };

    findParagraphs(xmlObject);

    return paragraphs
        .map(text => text.trim())
        .filter(Boolean);
};


const extractHeader = async (filePath) => {
    const fileBuffer = await fs.readFile(filePath);
    const zip = await JSZip.loadAsync(fileBuffer);
    const fileNames = Object.keys(zip.files);
    const headerFiles = fileNames.filter(name => /^word\/header[^/]*\.xml$/i.test(name) );
    const headers = [];

    for (const fileName of headerFiles) {
        const xml = await zip.file(fileName).async("string");
        const parsedXml = parser.parse(xml);
        const paragraphs = extractParagraphs(parsedXml);

        headers.push({
            file: fileName,
            text: paragraphs.join("\n")
        });
    }

    const headerText = headers.map(item => item.text).filter(Boolean).join("\n");
    const companyName = getFinalCompanyName(headerText);
    const cin = extractCIN(headerText);
    const type = extractCompanyType(cin);

    return {
        headers,
        headerText,
        Board_company: [
            {
                "company name": companyName,
                cin: cin,
                type: type
            }
        ]
    };
};

module.exports = {extractHeader};
