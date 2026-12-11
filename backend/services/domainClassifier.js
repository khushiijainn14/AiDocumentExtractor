
const { pipeline } = require("@huggingface/transformers");

let classifierPromise = null;

const loadClassifier = async () => {
    if (!classifierPromise) {
        classifierPromise = pipeline(
            "zero-shot-classification",
            "Xenova/distilbert-base-uncased-mnli"
        );
    }

    return classifierPromise;
};

const classifyDomainContext = async (companyName, website, context) => {

    const classifier = await loadClassifier();

    // Categories against which the model will compare the context
    const companyWebsiteLabel = `the official website of ${companyName}`;

    const candidateLabels = [
        companyWebsiteLabel,
        "a government or regulatory website",
        "an auditor or third-party website",
        "an unrelated website"
    ];

    // Information given to the model
    const inputText = `
        Company Name: ${companyName}
        Potential Website: ${website}
        Report Context: ${context}
    `;

    // Perform zero-shot classification
    const result = await classifier(
        inputText,
        candidateLabels
    );

    return {
        website,
        classification: result.labels[0],
        confidence: result.scores[0],
        isCompanyWebsite:
            result.labels[0] === companyWebsiteLabel
    };
};

module.exports = { classifyDomainContext };
