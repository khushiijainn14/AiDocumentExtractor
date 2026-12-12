
const extractionTargets = {

    // 1. Complete Board Report
    boardreporttext: {
        description: "Complete Board Report containing company details, directors and report information.",
        contentType: "document",
        headingClues: ["board report", "directors report", "annual report"],
        clues: ["the board presents", "during the financial year", "the company"],
        children: {
            Board_company: {
                description: "Company name, CIN and company type.",
                clues: ["company name", "corporate identity number", "cin", "private limited"]
            },
            Board_directors: {
                description: "Names and DINs of board directors.",
                clues: ["board of directors", "director name", "din", "composition of board"]
            }
        }
    },

    // 2. Signatory Details
    signatory_details: {
        description: "Names, DINs, dates and places of report signatories.",
        contentType: "table",
        headingClues: ["for and on behalf of the board", "signatures", "signed by directors"],
        clues: ["din", "director", "date", "place", "signature"]
    },

    // 3. Website Name
    websitename: {
        description: "Official website URL of the company.",
        contentType: "paragraph",
        headingClues: ["company website", "website details", "website of company"],
        clues: ["www.", "https", "http", "website", "web address"]
    },

    // 4. Board Meetings
    meeting_boardofdirectors: {
        description: "Total board meetings and individual meeting attendance details.",
        contentType: "table",
        headingClues: ["board meetings", "meetings of the board", "meetings held during the year"],
        clues: ["total meetings held", "meeting date", "board strength", "directors present", "attendance percentage"]
    },

    // 5. Attendance of Directors
    attendance_of_directors: {
        description: "Individual director attendance details.",
        contentType: "table",
        headingClues: ["attendance of directors", "directors attendance"],
        clues: ["meetings attended", "meetings held", "director name", "attendance"]
    },

    // 6. Committee Meetings
    committee_meetings: {
        description: "Details and total number of committee meetings.",
        contentType: "table",
        headingClues: ["committee meetings", "meetings of committees"],
        clues: ["audit committee", "nomination committee", "remuneration committee", "meetings held"]
    },

    // 7. Directors Responsibility Statement
    Directors_Responsibility_statement: {
        description: "Directors' responsibility statement under Section 134(5).",
        contentType: "paragraph",
        headingClues: ["directors responsibility statement", "responsibility of directors"],
        clues: ["accounting standards", "proper accounting records", "true and fair view", "going concern", "internal financial controls", "section 134"]
    },

    // 8. Auditor Reported Frauds
    auditor_reported_frauds: {
        description: "Frauds reported by auditors under Section 143(12).",
        contentType: "paragraph",
        headingClues: ["frauds reported by auditors", "fraud reporting"],
        clues: ["fraud", "section 143(12)", "central government", "auditor reported"]
    },

    // 9. Independent Director Declaration
    independent_director_declaration: {
        description: "Declarations submitted by independent directors.",
        contentType: "paragraph",
        headingClues: ["independent directors declaration", "declaration by independent directors"],
        clues: ["independent director", "section 149", "independence", "declaration"]
    },

    // 10. Director Appointment and Remuneration
    director_appointment_remuneration_disclosure: {
        description: "Director appointments, remuneration and related disclosures.",
        contentType: "paragraph",
        headingClues: ["appointment and remuneration", "directors remuneration"],
        clues: ["appointment", "remuneration", "managerial remuneration", "section 197"]
    },

    // 11. Statutory Auditor Remarks
    statutory_auditor_remarks: {
        description: "Statutory auditor observations and explanations provided by directors.",
        contentType: "table",
        headingClues: ["auditors report", "statutory auditors observations", "auditor qualifications"],
        clues: ["qualification", "reservation", "adverse remark", "disclaimer", "director explanation"]
    },

    // 12. Secretarial Auditor Remarks
    secretarial_auditor_remarks: {
        description: "Secretarial auditor observations and director comments.",
        contentType: "table",
        headingClues: ["secretarial audit report", "secretarial auditor observations"],
        clues: ["secretarial audit", "section 204", "auditor remark", "director comment", "not applicable"]
    },

    // 13. Section 186 Details
    section_186_details: {
        description: "Loans, guarantees and investments under Section 186.",
        contentType: "object",
        headingClues: ["loans guarantees and investments", "section 186"],
        clues: ["loan given", "guarantee given", "investment made", "reportable transaction", "section 186"]
    },

    // 14. Company State Description
    company_state_description: {
        description: "Overall company performance, business position, revenue and profitability.",
        contentType: "paragraph",
        headingClues: ["state of company's affairs", "financial performance", "operational performance"],
        clues: ["revenue generated", "net profit", "previous year", "current year", "business operations", "growth"]
    },

    // 15. Reserves Transfer
    reserves_transfer: {
        description: "Amount transferred to reserves or retained in the company.",
        contentType: "paragraph",
        headingClues: ["transfer to reserves", "amount transferred to reserves"],
        clues: ["transferred to reserves", "retained earnings", "nil", "surplus"]
    },

    // 16. Dividend Recommendation
    dividend_recommendation: {
        description: "Dividend recommendation or decision not to declare dividend.",
        contentType: "paragraph",
        headingClues: ["dividend", "recommendation of dividend"],
        clues: ["dividend recommended", "dividend declared", "no dividend", "conserve profits"]
    },

    // 17. Material Changes After Financial Year
    material_changes_post_fy: {
        description: "Material changes and commitments after the financial year end.",
        contentType: "paragraph",
        headingClues: ["material changes and commitments", "events after balance sheet date"],
        clues: ["material changes", "financial position", "end of financial year", "date of this report"]
    },

    // 18. Risk Management Policy
    risk_management_policy: {
        description: "Risk management policies, risks and mitigation measures.",
        contentType: "paragraph",
        headingClues: ["risk management policy", "risk management framework", "risks and concerns"],
        clues: ["risk factors", "risk threatening", "risk mitigation", "business risks", "minimal risk"]
    },

    // 19. Rule 8 Disclosures
    rule_8_8a_disclosures: {
        description: "Disclosures relating to energy conservation, technology absorption, foreign exchange and Rule 8(5) matters.",
        contentType: "object",
        headingClues: ["rule 8 disclosures", "conservation of energy", "technology absorption"],
        clues: ["energy conservation", "technology absorption", "foreign exchange earnings", "foreign exchange outgo"],
        children: {
            technology_absorption: {
                description: "Technology absorption details.",
                clues: ["technology absorption", "technology adopted", "technology imported"]
            },
            energy_conservation: {
                description: "Energy conservation measures.",
                clues: ["energy conservation", "energy saving", "power consumption"]
            },
            foreign_exchange_earnings_outgo: {
                description: "Foreign exchange earnings and expenditure.",
                clues: ["foreign exchange earnings", "foreign exchange outgo", "foreign currency"]
            },
            subsidiary_performance: {
                description: "Performance of subsidiaries and associated companies.",
                clues: ["subsidiary", "associate company", "performance"]
            },
            rule_8_5_disclosures: {
                description: "Other disclosures required under Rule 8(5).",
                clues: ["subsidiary changes", "independent director", "internal financial controls", "cost records", "ibc", "valuation", "financial summary", "change in business"]
            }
        }
    },

    // 20. Deposits Disclosures
    deposits_disclosures: {
        description: "Deposits accepted, unpaid deposits, defaults and non-compliant deposits.",
        contentType: "object",
        headingClues: ["deposits", "public deposits", "deposit disclosures"],
        clues: ["deposits accepted", "unpaid deposits", "unclaimed deposits", "default in repayment", "non-compliant deposits"]
    },

    // 21. Significant Orders
    significant_orders: {
        description: "Significant material orders passed by regulators or courts.",
        contentType: "paragraph",
        headingClues: ["significant orders", "material orders", "orders of regulators"],
        clues: ["regulators", "courts", "going concern", "future operations", "material orders"]
    },

    // 22. Board Evaluation Statement
    board_evaluation_statement: {
        description: "Evaluation of the board, its committees and individual directors.",
        contentType: "paragraph",
        headingClues: ["board evaluation", "evaluation of board performance"],
        clues: ["board performance", "individual directors", "committee performance", "evaluation criteria"]
    },

    // 23. Statutory Compliances
    statutory_compliances: {
        description: "Company compliance disclosures including workplace harassment and maternity benefits.",
        contentType: "object",
        headingClues: ["statutory compliances", "statutory disclosures", "compliance with applicable laws"],
        clues: ["sexual harassment", "maternity benefit", "workplace", "complaints received"],
        children: {
            sexual_harassment: {
                description: "POSH policy and workplace harassment complaint details.",
                clues: ["sexual harassment", "posh", "complaints received", "complaints disposed", "ninety days"]
            },
            maternity_benefit_compliance: {
                description: "Compliance with the Maternity Benefit Act.",
                clues: ["maternity benefit", "maternity leave", "maternity act", "compliance"]
            }
        }
    },

    // 24. Employee Count
    employee_count: {
        description: "Number of male, female and transgender employees.",
        contentType: "table",
        headingClues: ["employee details", "gender wise employee details", "employee strength"],
        clues: ["male employees", "female employees", "transgender employees", "number of employees"]
    },

    // 25. Other Matters
    other_matters: {
        description: "Additional disclosures and matters not covered under other report sections.",
        contentType: "array",
        headingClues: ["other matters", "other disclosures", "general information"],
        clues: ["additional information", "other matters", "further disclosures"]
    },

    // 26. Related Party Transaction
    related_party_transaction: {
        description: "Whether related party transactions occurred during the financial year.",
        contentType: "paragraph",
        headingClues: ["related party transactions", "transactions with related parties"],
        clues: ["related party", "arm's length", "ordinary course of business", "form aoc-2"]
    },

    // 27. Holding and Subsidiary Companies
    holding_subsidiary: {
        description: "Details of holding, subsidiary and associate companies.",
        contentType: "object",
        headingClues: ["holding subsidiary and associate companies", "subsidiary companies"],
        clues: ["holding company", "subsidiary company", "associate company", "number of companies"]
    },

    // 28. Managerial Personnel
    managerial_personnel: {
        description: "Number and details of directors and key managerial personnel.",
        contentType: "object",
        headingClues: ["directors and key managerial personnel", "key managerial personnel"],
        clues: ["number of directors", "key managerial personnel", "managing director", "company secretary"]
    },

    // 29. Managerial Personnel During the Year
    managerial_personnel_during_the_year: {
        description: "Directors and key managerial personnel who served or changed during the year.",
        contentType: "object",
        headingClues: ["changes in directors and key managerial personnel", "changes during the year"],
        clues: ["appointed", "resigned", "ceased to be", "change in constitution", "key managerial personnel"]
    },

    // 30. Share Capital
    share_capital: {
        description: "Previous year share capital, current year changes, equity shares and preference shares.",
        contentType: "object",
        headingClues: ["share capital", "capital structure", "changes in share capital"],
        clues: ["equity shares", "preference shares", "paid up capital", "nominal amount", "share premium"],
        children: {
            currentYearShareChanges: {
                description: "Changes in share capital during the current year.",
                clues: ["public issue", "rights issue", "bonus issue", "private placement", "esop", "sweat equity", "conversion of preference shares", "conversion of debentures"]
            }
        }
    }

};

module.exports = extractionTargets;
