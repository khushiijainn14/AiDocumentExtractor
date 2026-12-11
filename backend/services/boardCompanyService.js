const {classifyDomainContext} = require("./domainClassifier");
const cheerio = require("cheerio");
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
// /b matches to specific word or line, when it is part of that line or word 
const COMPANY_SUFFIX = /\b(?:ONE\s+PERSON\s+COMPANY|OPC|PRIVATE\s+LIMITED|PRIVATE\s+LTD\.?|PVT\.?\s*LIMITED|PVT\.?\s*LTD\.?|PUBLIC\s+LIMITED|LIMITED|LTD\.?)\b/i;
const LABEL_REGEX = /(?:Name\s+ofs\+the\s+Company|Company\s+Name|Name\s+of\s+Company)\s*[:\-]\s*(.+)/gi;
const SENTENCE_REGEX = /(?:of|for)\s+([A-Z][A-Z0-9\s&.,'-]*?(?:ONE\s+PERSON\s+COMPANY|OPC|PRIVATE\s+LIMITED|PRIVATE\s+LTD\.?|PVT\.?\s*LIMITED|PVT\.?\s*LTD\.?|PUBLIC\s+LIMITED|LIMITED|LTD\.?))/gi;
// const websiteRegex = /\b(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}(?:\/[^\s<>"']*)?/gi;
const ort = require("onnxruntime-node");
const path = require("path");
const { AutoTokenizer } = require("@huggingface/transformers");

const MODEL_PATH = path.join(
    __dirname,
    "../models/domain-ner/model.onnx"
);

const TOKENIZER_PATH = path.join(
    __dirname,
    "../models/domain-ner"
);

let modelSession = null;
let tokenizer = null;

const findSuffixCandidates = (documentText) => {
    return documentText.split(/\r?\n/).map(line => line.trim()).filter(line => COMPANY_SUFFIX.test(line));
};

const findLabelCandidates = (documentText) => {
    return [...documentText.matchAll(LABEL_REGEX)].map(match => match[1].trim());
};

const findSentenceCandidates = (documentText) => {
    return [...documentText.matchAll(SENTENCE_REGEX)].map(match => match[1].trim());
};

const getFinalCompanyName = (documentText) => {
    const suffixCandidates = findSuffixCandidates(documentText);
    const labelCandidates = findLabelCandidates(documentText);
    const sentenceCandidates = findSentenceCandidates(documentText);

    return suffixCandidates[0] || labelCandidates[0] || sentenceCandidates[0] ||"";
};

const extractCIN = (documentText) => {
    for (const match of documentText.matchAll(CIN_REGEX)) {
        const beforeCIN = documentText.slice(Math.max(0, match.index - 120),match.index );

        if (/CIN|Corporate Identity Number/i.test(beforeCIN)) {
            return match[0].toUpperCase();
        }
    }
    return "";
};

const extractCompanyType = (cin) => {
    if (!cin || !new RegExp(CIN_REGEX.source, "i").test(cin)){
        return "";
    }

    const companyCode = cin.trim().toUpperCase().slice(12, 15);

    return COMPANY_TYPE_CODES[companyCode] ?? "";
};

// boardd company details
const extractBoardCompany = (documentText) => {
    const companyName = getFinalCompanyName(documentText);
    const cin = extractCIN(documentText);
    const type = extractCompanyType(cin);

    return {
        Board_company: [
            {
                "company name": companyName,
                cin: cin,
                type: type
            }
        ]
    };
};


/// signatory details 
const findSignatoryDINs = (documentText) => {
    const dinRegex = /\bDIN\s*[:\-]?\s*(\d{8})\b/gi;
    const dinMatches = [...documentText.matchAll(dinRegex)];

    return dinMatches.map((match, index) => {

        const previousDIN = dinMatches[index - 1];
        const nextDIN = dinMatches[index + 1];

        const start = previousDIN
            ? previousDIN.index + previousDIN[0].length
            : Math.max(0, match.index - 250);

        const end = nextDIN
            ? nextDIN.index
            : Math.min(documentText.length, match.index + 300);

        const signatoryBlock = documentText.slice(start, end);

        const beforeDIN = documentText.slice(start, match.index);
        const afterDIN = documentText.slice(
            match.index + match[0].length,
            end
        );

        const nameLines = beforeDIN
            .split(/\r?\n/)
            .map(line => line.trim())
            .filter(line => line);

        const name = nameLines[nameLines.length - 1] || "";

        const dateMatch = afterDIN.match(
            /Date\s*[:\-]?\s*(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/i
        );

        const placeMatch = afterDIN.match(
            /Place\s*[:\-]?\s*([^\r\n]+)/i
        );

        return {
            din: match[1],
            name,
            date: dateMatch ? dateMatch[1] : "",
            place: placeMatch ? placeMatch[1].trim() : ""
        };
    });
};

// boarddirectors details 

const extractBoardDirectors = (html) => {
    const $ = cheerio.load(html);

    const directorTables = findDirectorTables($);

    if (directorTables.length === 0) {
        console.log("Director tables not found!");

        return {
            Board_directors: []
        };
    }

    console.log("Director tables found:", directorTables.length);

    const allDirectors = [];

    directorTables.forEach((table, index) => {

        console.log(`Processing Director Table ${index + 1}`);

        const headers = extractDirectorHeaders(table, $);
        console.log("Director Headers:", headers);

        const columnIndexes = getDirectorColumnIndexes(headers);
        console.log("Director Column Indexes:", columnIndexes);

        const rows = extractDirectorRows(table, $);
        console.log("Director Rows:", rows);

        const directors = rows.map(row =>
            cleanDirectorData(row, columnIndexes)
        );

        allDirectors.push(...directors);
    });

    return {
        Board_directors: allDirectors
    };
};


// FIND BOARD OF DIRECTORS SECTION AND ITS TABLES
const findDirectorTables = ($) => {
    let directorTables = [];
    let headingFound = false;

    $("p, h1, h2, h3, h4, h5, h6, table").each((index, element) => {

        const currentElement = $(element);

        const text = currentElement.text().replace(/\s+/g, " ").trim();

        if (!headingFound) {
            if (/board of directors/i.test(text)) {
                headingFound = true;
            }
            return;
        }

        if (currentElement.is("table")) {

            const headers = currentElement.find("tr").first()
                .find("th, td")
                .map((i, cell) => $(cell).text().toLowerCase().trim())
                .get();

            const hasDIN = headers.some(header => /\bdin\b|director identification number/i.test(header));

            const hasName = headers.some(header => /name|director/i.test(header));

            if (hasDIN && hasName) {
                directorTables.push(currentElement);
            }
        }

        if (/^(?:significant|independent|key managerial|shareholding|auditor)/i.test(text)) {
            return false;
        }
    });

    return directorTables;
};

// EXTRACT COLUMN HEADINGS

const extractDirectorHeaders = (table, $) => {
    const headers = [];

    table.find("tr").first().find("th, td").each((index, cell) => {
        headers.push($(cell).text().trim().toLowerCase());
    });

    return headers;
};


// EXTRACT TABLE ROWS

const extractDirectorRows = (table, $) => {
    const rows = [];

    table.find("tr").slice(1).each((index, row) => {
        const cells = [];

        $(row).find("th, td").each((i, cell) => {
            cells.push($(cell).text().trim());
        });

        rows.push(cells);
    });

    return rows;
};


// MAP DIFFERENT COLUMN NAMES
const getDirectorColumnIndexes = (headers) => {

    const columnAliases = {
        name: [
            "name",
            "name of director",
            "director name",
            "directors name"
        ],

        din: [
            "din",
            "din of director",
            "director identification number"
        ],

        date: [
            "date of appointment",
            "appointment date",
            "date of joining"
        ],

        place: [
            "place",
            "place of signing",
            "location"
        ]
    };

    const normalize = (header) => {
        return header
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .replace(/\s+/g, " ")
            .trim();
    };

    const normalizedHeaders = headers.map(normalize);

    const findColumn = (aliases) => {
        return normalizedHeaders.findIndex(header =>
            aliases.includes(header)
        );
    };

    return {
        name: findColumn(columnAliases.name),
        din: findColumn(columnAliases.din),
        date: findColumn(columnAliases.date),
        place: findColumn(columnAliases.place)
    };
};


// CLEAN DIRECTOR DATA
const cleanDirectorData = (cells, columnIndexes) => {

    const getValue = (index) => {
        return index !== -1 ? (cells[index] || "").trim() : "";
    };

    return {
        din: getValue(columnIndexes.din),

        name: getValue(columnIndexes.name)
            .replace(/^(Mrs\.?|Mr\.?|Ms\.?|Dr\.?)\s*/i, ""),

        date: getValue(columnIndexes.date),

        place: getValue(columnIndexes.place)
    };
};

// website name 
// WEBSITE NAME EXTRACTION

const extractWebsiteName = async (documentText, companyName) => {

    if (!documentText || !companyName) {
        return { websitename: null };
    }

    // Extract domain candidates using BERT
    const websites = await extractDomainsUsingNER(documentText);
console.log("NER DOMAIN CANDIDATES:", websites);
    if (!websites.length) {
        return { websitename: null };
    }

    // Identify which domain belongs to the company
    const results = await Promise.all(
        websites.map(({ websitename, context }) =>
            classifyDomainContext(companyName, websitename, context)
        )
    );

    const companyWebsite = results
        .filter(result => result.isCompanyWebsite)
        .sort((a, b) => b.confidence - a.confidence)[0];

    return {
        websitename: companyWebsite?.website || null
    };
};


// LOAD MODEL ONCE

const loadDomainNERModel = async () => {

    if (!domainNERModel) {
        const modelPath = path.join(__dirname, "../models/domain-ner/model.onnx");
        domainNERModel = await ort.InferenceSession.create(modelPath);
    }

    return domainNERModel;
};


// PREDICT TOKEN LABELS

const predictDomainTokens = async (encoding) => {

    const model = await loadDomainNERModel();

    const inputIds = encoding.getIds();
    const attentionMask = encoding.getAttentionMask();

    const toTensor = values => new ort.Tensor(
        "int64",
        BigInt64Array.from(values, BigInt),
        [1, values.length]
    );

    const results = await model.run({
        input_ids: toTensor(inputIds),
        attention_mask: toTensor(attentionMask)
    });

    const logits = results[model.outputNames[0]].data;
    const predictions = [];

    for (let i = 0; i < inputIds.length; i++) {

        const scores = logits.slice(i * 3, i * 3 + 3);
        predictions.push(
            scores.indexOf(Math.max(...scores))
        );
    }

    return predictions;
};


// CONVERT PREDICTIONS INTO DOMAINS

const extractDomainsFromPredictions = (text, encoding, predictions) => {

    const offsets = encoding.getOffsets();
    const websites = new Map();
    let currentDomain = null;

    const saveDomain = () => {

        if (!currentDomain) return;

        const domain = text.slice(currentDomain.start, currentDomain.end);
        const key = domain.toLowerCase();

        if (domain.trim() && !websites.has(key)) {
            websites.set(key, {
                websitename: domain,
                context: text.slice(
                    Math.max(0, currentDomain.start - 100),
                    Math.min(text.length, currentDomain.end + 100)
                ).trim()
            });
        }

        currentDomain = null;
    };

    for (let i = 0; i < predictions.length; i++) {

        const [start, end] = offsets[i];
        if (start === end) continue;

        if (predictions[i] === 1) {
            saveDomain();
            currentDomain = { start, end };
        }
        else if (predictions[i] === 2 && currentDomain) {
            currentDomain.end = end;
        }
        else {
            saveDomain();
        }
    }

    saveDomain();

    return [...websites.values()];
};


// TOKENIZE AND EXTRACT DOMAINS
const extractDomainsUsingNER = async (documentText) => {
    if (!domainTokenizer) {
        const { Tokenizer } = await import("tokenizers");

        domainTokenizer = await Tokenizer.fromFile(
            path.join(__dirname, "../training/tokenizer.json")
        );
    }

    const encoding = await domainTokenizer.encode(documentText);
    const predictions = await predictDomainTokens(encoding);

    return extractDomainsFromPredictions(
        documentText,
        encoding,
        predictions
    );
};

module.exports = {
    extractBoardCompany,
    extractBoardDirectors,
    findSignatoryDINs,
     extractWebsiteName
};