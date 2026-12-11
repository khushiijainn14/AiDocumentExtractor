
const trainingData = [

    // 1. Explicit website mentions
    {
        text: "The official website of ABC Limited is www.abc.com.",
        entities: [{ start: 41, end: 52, label: "DOMAIN" }]
    },
    {
        text: "For more information, please visit abc.in.",
        entities: [{ start: 35, end: 41, label: "DOMAIN" }]
    },
    {
        text: "The company's website is https://www.xyz.co.in.",
        entities: [{ start: 33, end: 45, label: "DOMAIN" }]
    },
    {
        text: "Website: www.businessnow.in",
        entities: [{ start: 9, end: 26, label: "DOMAIN" }]
    },
    {
        text: "The web address of the company is example.org.",
        entities: [{ start: 34, end: 45, label: "DOMAIN" }]
    },
    {
        text: "The official web portal can be accessed at abc.com.",
        entities: [{ start: 43, end: 50, label: "DOMAIN" }]
    },
    {
        text: "Please refer to www.companyname.in for further details.",
        entities: [{ start: 16, end: 33, label: "DOMAIN" }]
    },
    {
        text: "The website address is https://example.co.in/about-us.",
        entities: [{ start: 31, end: 44, label: "DOMAIN" }]
    },
    {
        text: "Visit our website at www.samplebusiness.in today.",
        entities: [{ start: 21, end: 42, label: "DOMAIN" }]
    },
    {
        text: "The company's internet address is demo.com.",
        entities: [{ start: 34, end: 42, label: "DOMAIN" }]
    },
    {
        text: "Further details are available on www.businessgroup.com.",
        entities: [{ start: 33, end: 53, label: "DOMAIN" }]
    },
    {
        text: "The corporate website is www.company.org.",
        entities: [{ start: 25, end: 40, label: "DOMAIN" }]
    },
    {
        text: "Website of the subsidiary: services.abc.com.",
        entities: [{ start: 26, end: 41, label: "DOMAIN" }]
    },
    {
        text: "The domain name registered by the company is abcgroup.in.",
        entities: [{ start: 46, end: 56, label: "DOMAIN" }]
    },
    {
        text: "The company maintains its website at HTTPS://WWW.EXAMPLE.COM.",
        entities: [{ start: 45, end: 59, label: "DOMAIN" }]
    },

    // 2. Domains in ordinary sentences and URL formats
    {
        text: "Shareholders may obtain updates from www.zenith.in, which is the company's website.",
        entities: [{ start: 37, end: 50, label: "DOMAIN" }]
    },
    {
        text: "(www.orbit.co.in) is the website referred to in the report.",
        entities: [{ start: 1, end: 16, label: "DOMAIN" }]
    },
    {
        text: "The website, www.northstar.com, contains the annual report.",
        entities: [{ start: 13, end: 29, label: "DOMAIN" }]
    },
    {
        text: "Please see https://portal.river.in/investors for investor information.",
        entities: [{ start: 19, end: 34, label: "DOMAIN" }]
    },
    {
        text: "The company website can be found at http://www.greenfield.org/contact.",
        entities: [{ start: 43, end: 60, label: "DOMAIN" }]
    },
    {
        text: "A link to www.sunrise.co is provided in the report.",
        entities: [{ start: 10, end: 24, label: "DOMAIN" }]
    },
    {
        text: "The domain WWW.METRO.IN is printed in the footer.",
        entities: [{ start: 10, end: 22, label: "DOMAIN" }]
    },
    {
        text: "For product information, visit shop.lotus.example.com.",
        entities: [{ start: 31, end: 53, label: "DOMAIN" }]
    },
    {
        text: "The website is www.blue-sky.in.",
        entities: [{ start: 15, end: 30, label: "DOMAIN" }]
    },
    {
        text: "The company's website URL is https://investors.aurora.com/page?id=10.",
        entities: [{ start: 37, end: 58, label: "DOMAIN" }]
    },

    // 3. Multiple domains in one sentence
    {
        text: "The company website is www.alpha.in, while its subsidiary operates www.beta.in.",
        entities: [
            { start: 24, end: 36, label: "DOMAIN" },
            { start: 67, end: 78, label: "DOMAIN" }
        ]
    },
    {
        text: "The report refers to www.abc.com and www.xyz.com.",
        entities: [
            { start: 20, end: 31, label: "DOMAIN" },
            { start: 36, end: 47, label: "DOMAIN" }
        ]
    },
    {
        text: "The company website is abc.in and the investor portal is investors.abc.in.",
        entities: [
            { start: 23, end: 29, label: "DOMAIN" },
            { start: 59, end: 74, label: "DOMAIN" }
        ]
    },
    {
        text: "The report lists www.company.in, www.auditor.in and www.regulator.in.",
        entities: [
            { start: 16, end: 31, label: "DOMAIN" },
            { start: 33, end: 48, label: "DOMAIN" },
            { start: 53, end: 68, label: "DOMAIN" }
        ]
    },
    {
        text: "Visit www.first.co.in; additional information is hosted at www.second.org.",
        entities: [
            { start: 6, end: 21, label: "DOMAIN" },
            { start: 57, end: 72, label: "DOMAIN" }
        ]
    },
    {
        text: "The website is www.abc.com and the same address, www.abc.com, appears in the footer.",
        entities: [
            { start: 15, end: 26, label: "DOMAIN" },
            { start: 49, end: 60, label: "DOMAIN" }
        ]
    },
    {
        text: "The company uses portal.example.in and careers.example.in.",
        entities: [
            { start: 17, end: 35, label: "DOMAIN" },
            { start: 40, end: 58, label: "DOMAIN" }
        ]
    },
    {
        text: "The report mentions https://one.example.com/a and https://two.example.com/b.",
        entities: [
            { start: 26, end: 41, label: "DOMAIN" },
            { start: 56, end: 71, label: "DOMAIN" }
        ]
    },
    {
        text: "The company website is www.abc.com; its auditor's website is www.audit.in.",
        entities: [
            { start: 24, end: 35, label: "DOMAIN" },
            { start: 61, end: 73, label: "DOMAIN" }
        ]
    },
    {
        text: "The company website is www.abc.com and the contact email is info@abc.com.",
        entities: [
            { start: 24, end: 35, label: "DOMAIN" }
        ]
    },

    // 4. Email addresses and non-website contexts
    {
        text: "For correspondence, contact info@abc.com.",
        entities: []
    },
    {
        text: "The registered email address is investor.relations@company.in.",
        entities: []
    },
    {
        text: "Please send queries to support@gmail.com.",
        entities: []
    },
    {
        text: "The auditor can be contacted at audit@yahoo.com.",
        entities: []
    },
    {
        text: "The company uses abc.com in the email address accounts@abc.com.",
        entities: []
    },
    {
        text: "The registered office is located in Jaipur, Rajasthan.",
        entities: []
    },
    {
        text: "The company is engaged in manufacturing and trading activities.",
        entities: []
    },
    {
        text: "The Board of Directors met during the financial year.",
        entities: []
    },
    {
        text: "The statutory auditor submitted its report to the members.",
        entities: []
    },
    {
        text: "The company has no website to report.",
        entities: []
    },

    // 5. Hard negatives and mixed cases
    {
        text: "The company has not provided its website address in the annual report.",
        entities: []
    },
    {
        text: "The email domain is abc.com, but no company website is stated.",
        entities: []
    },
    {
        text: "The report contains the email info@abc.com and no separate website address.",
        entities: []
    },
    {
        text: "The company's website is not available as on the date of this report.",
        entities: []
    },
    {
        text: "The company website is www.abc.com; queries may be sent to info@abc.com.",
        entities: [
            { start: 24, end: 35, label: "DOMAIN" }
        ]
    },
    {
        text: "The statutory auditor's website is www.auditfirm.in.",
        entities: [
            { start: 34, end: 51, label: "DOMAIN" }
        ]
    },
    {
        text: "The regulator's portal is www.regulator.gov.in.",
        entities: [
            { start: 26, end: 46, label: "DOMAIN" }
        ]
    },
    {
        text: "The stock exchange website www.exchange.com is mentioned in the filing.",
        entities: [
            { start: 27, end: 43, label: "DOMAIN" }
        ]
    },
    {
        text: "The company's website is www.abc.com and the auditor's website is www.auditfirm.in.",
        entities: [
            { start: 24, end: 35, label: "DOMAIN" },
            { start: 67, end: 83, label: "DOMAIN" }
        ]
    },
    {
        text: "The report mentions the email abc@xyz.com and the website www.xyz.com.",
        entities: [
            { start: 57, end: 68, label: "DOMAIN" }
        ]
    }

];

module.exports = trainingData;
