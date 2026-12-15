
const extractionSchema = {
    type: "object",
    description: "Complete information to be extracted from the company's Board's Report.",
    properties: {
        boardreporttext: {
            type: "array",
            description: "Basic company information and details of directors mentioned in the Board's Report.",
            items: {
                type: "object",
                properties: {
                    Board_company: {
                        type: "array",
                        description: "Details identifying the company.",
                        items: {
                            type: "object",
                            properties: {
                                "company name": {
                                    type: "string",
                                    description: "Registered or official name of the company."
                                },
                                cin: {
                                    type: "string",
                                    description: "Corporate Identification Number (CIN) of the company."
                                },
                                type: {
                                    type: "string",
                                    description: "Legal category of the company, such as Private Limited or Public Limited."
                                }
                            }
                        }
                    },
                    Board_directors: {
                        type: "array",
                        description: "Details of directors associated with the company.",
                        items: {
                            type: "object",
                            properties: {
                                din: {
                                    type: "string",
                                    description: "Director Identification Number (DIN) of the director."
                                },
                                name: {
                                    type: "string",
                                    description: "Full name of the director."
                                },
                                date: {
                                    type: "string",
                                    description: "Date associated with the director's details in the report."
                                },
                                place: {
                                    type: "string",
                                    description: "Place or location associated with the director's details."
                                }
                            }
                        }
                    }
                }
            }
        },

        signatory_details: {
            type: "array",
            description: "Details of the persons signing the Board's Report.",
            items: {
                type: "object",
                properties: {
                    din: {
                        type: "string",
                        description: "Director Identification Number of the signatory, where applicable."
                    },
                    name: {
                        type: "string",
                        description: "Full name of the person signing the report."
                    },
                    date: {
                        type: "string",
                        description: "Date on which the report is signed."
                    },
                    place: {
                        type: "string",
                        description: "Place where the report is signed."
                    }
                }
            }
        },

        websitename: {
            type: "array",
            description: "Website addresses disclosed by the company.",
            items: {
                type: "object",
                properties: {
                    websitename: {
                        type: "string",
                        description: "Website URL or official website address of the company."
                    }
                }
            }
        },

        meeting_boardofdirectors: {
            type: "object",
            description: "Information about meetings of the Board of Directors during the financial year.",
            properties: {
                total_meetings_held: {
                    type: "number",
                    description: "Total number of Board of Directors meetings held during the financial year."
                },
                meetings: {
                    type: "array",
                    description: "Individual Board of Directors meeting details.",
                    items: {
                        type: "object",
                        properties: {
                            serial_number: {
                                type: "number",
                                description: "Serial number of the Board meeting."
                            },
                            date: {
                                type: "string",
                                description: "Date on which the Board meeting was held."
                            },
                            board_strength: {
                                type: "number",
                                description: "Total number of directors on the Board at the time of the meeting."
                            },
                            directors_present: {
                                type: "number",
                                description: "Number of directors present at the meeting."
                            },
                            percentage_attendance: {
                                type: "string",
                                description: "Percentage of directors attending the meeting."
                            }
                        }
                    }
                }
            }
        },

        attendance_of_directors: {
            type: "array",
            description: "Director-wise attendance information for Board meetings.",
            items: {
                type: "object",
                description: "Attendance details of an individual director.",
                properties: {}
            }
        },

        committee_meetings: {
            type: "object",
            description: "Information about meetings conducted by Board committees.",
            properties: {
                total_meetings_held: {
                    type: "number",
                    description: "Total number of committee meetings held during the financial year."
                },
                meetings: {
                    type: "array",
                    description: "Details of individual committee meetings.",
                    items: {
                        type: "object",
                        description: "Details of a particular committee meeting.",
                        properties: {}
                    }
                }
            }
        },

        Directors_Responsibility_statement: {
            type: "object",
            description: "Statement made by the directors regarding their responsibilities under applicable law.",
            properties: {
                content: {
                    type: "string",
                    description: "Complete text of the Directors' Responsibility Statement."
                }
            }
        },

        auditor_reported_frauds: {
            type: "object",
            description: "Disclosure of frauds reported by auditors under applicable company law.",
            properties: {
                content: {
                    type: "string",
                    description: "Details of frauds reported by the auditors, or the statement that no such fraud was reported."
                }
            }
        },

        independent_director_declaration: {
            type: "object",
            description: "Disclosure relating to declarations received from independent directors.",
            properties: {
                content: {
                    type: "string",
                    description: "Details of declarations received from independent directors regarding their eligibility and independence."
                }
            }
        },

        director_appointment_remuneration_disclosure: {
            type: "object",
            description: "Disclosure relating to the appointment, reappointment and remuneration of directors and key managerial personnel.",
            properties: {
                content: {
                    type: "string",
                    description: "Details of director and key managerial personnel appointments, reappointments and remuneration disclosures."
                }
            }
        },

        statutory_auditor_remarks: {
            type: "array",
            description: "Remarks or qualifications made by the statutory auditor and the corresponding directors' responses.",
            items: {
                type: "object",
                properties: {
                    sr_no: {
                        type: "number",
                        description: "Serial number of the statutory auditor's remark."
                    },
                    auditor_remark: {
                        type: "string",
                        description: "Remark, observation, qualification or adverse comment made by the statutory auditor."
                    },
                    director_comment: {
                        type: "string",
                        description: "Explanation or response provided by the Board of Directors to the auditor's remark."
                    }
                }
            }
        },

        secretarial_auditor_remarks: {
            type: "array",
            description: "Remarks made by the secretarial auditor and the corresponding directors' responses.",
            items: {
                type: "object",
                properties: {
                    sr_no: {
                        type: "number",
                        description: "Serial number of the secretarial auditor's remark."
                    },
                    auditor_remark: {
                        type: "string",
                        description: "Remark, qualification or observation made by the secretarial auditor."
                    },
                    director_comment: {
                        type: "string",
                        description: "Explanation or response provided by the Board to the secretarial auditor's remark."
                    }
                }
            }
        },

        section_186_details: {
            type: "object",
            description: "Disclosures relating to loans, guarantees, securities and investments under Section 186 of the Companies Act, 2013.",
            properties: {
                loan_or_guarantee_given: {
                    type: "string",
                    description: "Details of loans given, guarantees provided or securities furnished by the company under Section 186."
                },
                "company_undersection186(11)": {
                    type: "string",
                    description: "Disclosure regarding whether the company falls under the exemption provided by Section 186(11)."
                },
                reportable_transaction: {
                    type: "string",
                    description: "Details of transactions that are required to be reported under Section 186."
                },
                non_reportable_reason: {
                    type: "string",
                    description: "Reason why a transaction or activity is not reportable under Section 186, where disclosed."
                }
            }
        },

        company_state_description: {
            type: "object",
            description: "Overview of the company's affairs and business performance during the financial year.",
            properties: {
                content: {
                    type: "string",
                    description: "Narrative describing the state of the company's affairs, operations and performance."
                }
            }
        },

        reserves_transfer: {
            type: "object",
            description: "Disclosure of amounts transferred to reserves during the financial year.",
            properties: {
                description: {
                    type: "string",
                    description: "Details of the transfer of profits or amounts to the company's reserves."
                },
                amount_in_inr: {
                    type: "string",
                    description: "Amount transferred to reserves, expressed in Indian Rupees."
                }
            }
        },

        dividend_recommendation: {
            type: "object",
            description: "Recommendation or declaration of dividend by the Board.",
            properties: {
                description: {
                    type: "string",
                    description: "Details of the dividend recommended or declared by the Board."
                },
                amount_in_inr: {
                    type: "number",
                    description: "Dividend amount expressed in Indian Rupees, where disclosed."
                }
            }
        },

        material_changes_post_fy: {
            type: "object",
            description: "Disclosure of material changes and commitments occurring after the close of the financial year.",
            properties: {
                content: {
                    type: "string",
                    description: "Details of material changes and commitments affecting the financial position of the company after the financial year ended."
                }
            }
        },

        risk_management_policy: {
            type: "object",
            description: "Disclosure of the company's risk management policy and risk management framework.",
            properties: {
                content: {
                    type: "string",
                    description: "Details of the risk management policy, identified risks and measures adopted by the company."
                }
            }
        },

        rule_8_8a_disclosures: {
            type: "object",
            description: "Disclosures under the applicable provisions of the Companies (Accounts) Rules, including Rule 8 and Rule 8A.",
            properties: {
                technology_absorption: {
                    type: "string",
                    description: "Details of efforts made towards technology absorption and benefits derived from such efforts."
                },
                energy_conservation: {
                    type: "string",
                    description: "Details of measures taken for energy conservation and related disclosures."
                },
                foreign_exchange_earnings_outgo: {
                    type: "string",
                    description: "Details of foreign exchange earnings and expenditure during the financial year."
                },
                subsidiary_performance: {
                    type: "string",
                    description: "Details of the performance and financial position of subsidiaries, associates or joint ventures, where applicable."
                },

                rule_8_5_disclosures: {
                    type: "object",
                    description: "Additional disclosures relating to matters prescribed under Rule 8(5) of the Companies (Accounts) Rules.",
                    properties: {
                        subsidiary_changes: {
                            type: "string",
                            description: "Details of changes in subsidiaries, associates or joint ventures during the financial year."
                        },
                        independent_director_opinion: {
                            type: "string",
                            description: "Disclosure of the opinion or confirmation provided by independent directors regarding their independence, where applicable."
                        },
                        internal_financial_controls: {
                            type: "string",
                            description: "Details of the adequacy of internal financial controls with reference to financial statements."
                        },
                        cost_records_maintenance: {
                            type: "string",
                            description: "Disclosure regarding maintenance of cost records as prescribed under the Companies Act."
                        },
                        ibc_proceedings: {
                            type: "string",
                            description: "Details of applications made or proceedings pending under the Insolvency and Bankruptcy Code, 2016."
                        },
                        valuation_difference: {
                            type: "string",
                            description: "Details of differences between the valuation amounts at the time of a one-time settlement and the valuation of assets when borrowing from banks or financial institutions, where applicable."
                        },
                        financial_summary: {
                            type: "string",
                            description: "Summary of the company's financial performance and financial position."
                        },
                        change_in_nature_of_business: {
                            type: "string",
                            description: "Details of any change in the nature of the company's business during the financial year."
                        },
                        directors_kmp_changes: {
                            type: "string",
                            description: "Details of changes in directors and key managerial personnel during the financial year."
                        }
                    }
                },

                deposits_disclosures: {
                    type: "object",
                    description: "Disclosures relating to deposits accepted by the company and defaults in repayment of deposits.",
                    properties: {
                        accepted: {
                            type: "string",
                            description: "Details or amount of deposits accepted by the company during the financial year."
                        },
                        unpaid_or_unclaimed: {
                            type: "string",
                            description: "Details or amount of deposits remaining unpaid or unclaimed at the end of the financial year."
                        },
                        default_beginning: {
                            type: "string",
                            description: "Amount of default in repayment of deposits or payment of interest at the beginning of the financial year."
                        },
                        default_max: {
                            type: "string",
                            description: "Maximum amount of default in repayment of deposits or payment of interest during the financial year."
                        },
                        default_end: {
                            type: "string",
                            description: "Amount of default in repayment of deposits or payment of interest at the end of the financial year."
                        },
                        cases_default_beginning: {
                            type: "string",
                            description: "Number of cases of default in repayment of deposits or payment of interest at the beginning of the financial year."
                        },
                        cases_default_max: {
                            type: "string",
                            description: "Maximum number of cases of default in repayment of deposits or payment of interest during the financial year."
                        },
                        cases_default_end: {
                            type: "string",
                            description: "Number of cases of default in repayment of deposits or payment of interest at the end of the financial year."
                        },
                        non_compliant_deposits: {
                            type: "string",
                            description: "Details of deposits that are not in compliance with the requirements of the Companies Act."
                        }
                    }
                },

                significant_orders: {
                    type: "string",
                    description: "Details of significant and material orders passed by regulators, courts or tribunals that affect the company's going concern status or future operations."
                },

                board_evaluation_statement: {
                    type: "string",
                    description: "Statement regarding the formal annual evaluation of the Board, its committees and individual directors."
                },

                statutory_compliances: {
                    type: "object",
                    description: "Disclosures regarding compliance with applicable statutory requirements.",
                    properties: {
                        sexual_harassment: {
                            type: "object",
                            description: "Disclosure regarding compliance with the Prevention of Sexual Harassment at Workplace Act.",
                            properties: {
                                compliance_statement: {
                                    type: "string",
                                    description: "Statement regarding the company's compliance with the provisions relating to prevention of sexual harassment at the workplace."
                                },
                                complaints_received: {
                                    type: "number",
                                    description: "Number of sexual harassment complaints received during the financial year."
                                },
                                complaints_disposed: {
                                    type: "number",
                                    description: "Number of sexual harassment complaints disposed of during the financial year."
                                },
                                complaints_beyond_90_days: {
                                    type: "number",
                                    description: "Number of sexual harassment complaints pending for more than 90 days."
                                }
                            }
                        },
                        maternity_benefit_compliance: {
                            type: "string",
                            description: "Statement regarding the company's compliance with the Maternity Benefit Act and applicable requirements."
                        }
                    }
                },

                employee_count: {
                    type: "object",
                    description: "Employee headcount classified by gender.",
                    properties: {
                        female: {
                            type: "number",
                            description: "Number of female employees in the company."
                        },
                        male: {
                            type: "number",
                            description: "Number of male employees in the company."
                        },
                        transgender: {
                            type: "number",
                            description: "Number of transgender employees in the company."
                        }
                    }
                }
            }
        },

        other_matters: {
            type: "array",
            description: "Other disclosures and matters included in the Board's Report that are not covered by the separately defined sections.",
            items: {
                type: "object",
                description: "An individual additional matter disclosed in the Board's Report.",
                properties: {}
            }
        },

        related_party_transaction: {
            type: "string",
            description: "Disclosure of contracts or arrangements with related parties, including details required under applicable company law and the relevant prescribed form."
        },

        holding_subsidiary: {
            type: "object",
            description: "Information about the company's holding, subsidiary and associate company relationships.",
            properties: {
                number_of_company: {
                    type: "number",
                    description: "Number of holding, subsidiary or associate companies covered by the disclosure."
                },
                meetings: {
                    type: "array",
                    description: "Details or summary of meetings relating to holding, subsidiary or associate companies.",
                    items: {
                        type: "object",
                        description: "An individual meeting or related disclosure.",
                        properties: {}
                    }
                }
            }
        },

        managerial_personnel: {
            type: "object",
            description: "Details of the number of directors and key managerial personnel and their changes, as represented by this section.",
            properties: {
                Number_Directors_and_Key_managerial_personnel: {
                    type: "number",
                    description: "Number of directors and key managerial personnel covered by this disclosure."
                },
                meetings: {
                    type: "array",
                    description: "Details of meetings or related records associated with directors and key managerial personnel.",
                    items: {
                        type: "object",
                        description: "An individual meeting or related record.",
                        properties: {}
                    }
                }
            }
        },

        managerial_personnel_during_the_year: {
            type: "object",
            description: "Details of directors and key managerial personnel during the financial year.",
            properties: {
                Number_Directors_and_Key_managerial_personnel: {
                    type: "number",
                    description: "Number of directors and key managerial personnel during the financial year."
                },
                meetings: {
                    type: "array",
                    description: "Details of meetings or related records concerning directors and key managerial personnel during the financial year.",
                    items: {
                        type: "object",
                        description: "An individual meeting or related record during the financial year.",
                        properties: {}
                    }
                }
            }
        },

        share_capital: {
            type: "object",
            description: "Details of the company's equity and preference share capital, including previous-year balances and changes during the current financial year.",
            properties: {
                totalquantityequitysharespriviousyear: {
                    type: "string",
                    description: "Total number of equity shares outstanding at the end of the previous financial year."
                },
                totalequitysharespriviousyearrupeesvalue: {
                    type: "number",
                    description: "Total rupee value of equity shares for the previous financial year."
                },
                totalequitysharespriviousyearrupees: {
                    type: "string",
                    description: "Equity share capital amount in rupees for the previous financial year."
                },
                totalPremiumequitysharespriviousyearrupees: {
                    type: "string",
                    description: "Total securities premium relating to equity shares for the previous financial year, expressed in rupees."
                },
                totalquantitypreferensesharespriviousyear: {
                    type: "string",
                    description: "Total number of preference shares outstanding at the end of the previous financial year."
                },
                totalpreferensesharespriviousyearrupeesvalue: {
                    type: "number",
                    description: "Total rupee value of preference shares for the previous financial year."
                },
                totalpreferensesharespriviousyearrupees: {
                    type: "string",
                    description: "Preference share capital amount in rupees for the previous financial year."
                },
                totalPremiumPreferencesharespriviousyearrupees: {
                    type: "string",
                    description: "Total securities premium relating to preference shares for the previous financial year, expressed in rupees."
                },

                currentYearShareChanges: {
                    type: "object",
                    description: "Details of changes in the company's share capital during the current financial year through different types of share issues.",
                    properties: {
                        publicIssue: {
                            type: "object",
                            description: "Equity or preference shares issued to the public during the financial year.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of shares issued through a public issue."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of shares issued through a public issue."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of shares issued through a public issue."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium received on shares issued through a public issue."
                                }
                            }
                        },
                        rightsIssue: {
                            type: "object",
                            description: "Shares issued to existing shareholders through a rights issue.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of shares issued through a rights issue."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of shares issued through a rights issue."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of shares issued through a rights issue."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium received on shares issued through a rights issue."
                                }
                            }
                        },
                        bonusIssue: {
                            type: "object",
                            description: "Shares issued to existing shareholders as bonus shares.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of bonus shares issued."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of bonus shares issued."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of bonus shares issued."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium associated with the bonus shares, where applicable."
                                }
                            }
                        },
                        "privatePlacement/Preferential allotment": {
                            type: "object",
                            description: "Shares issued through private placement or preferential allotment.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of shares issued through private placement or preferential allotment."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of shares issued through private placement or preferential allotment."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of shares issued through private placement or preferential allotment."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium received through private placement or preferential allotment."
                                }
                            }
                        },
                        esops: {
                            type: "object",
                            description: "Shares issued or allotted under the Employee Stock Option Scheme (ESOP).",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of shares issued or allotted under the ESOP."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of shares issued under the ESOP."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of shares issued under the ESOP."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium received on shares issued under the ESOP."
                                }
                            }
                        },
                        sweatEquity: {
                            type: "object",
                            description: "Sweat equity shares issued by the company.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of sweat equity shares issued."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of sweat equity shares issued."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of sweat equity shares issued."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium associated with sweat equity shares issued."
                                }
                            }
                        },
                        conversionOfPreferenceShares: {
                            type: "object",
                            description: "Shares issued upon conversion of preference shares into equity shares.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of equity shares issued through conversion of preference shares."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of equity shares issued through conversion of preference shares."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of equity shares issued through conversion of preference shares."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium associated with equity shares issued through conversion of preference shares."
                                }
                            }
                        },
                        conversionOfDebentures: {
                            type: "object",
                            description: "Shares issued upon conversion of debentures into equity shares.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of equity shares issued through conversion of debentures."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of equity shares issued through conversion of debentures."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of equity shares issued through conversion of debentures."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium associated with equity shares issued through conversion of debentures."
                                }
                            }
                        },
                        gdrsOrAdrs: {
                            type: "object",
                            description: "Shares issued through Global Depository Receipts (GDRs) or American Depository Receipts (ADRs).",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of shares issued through GDRs or ADRs."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of shares issued through GDRs or ADRs."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of shares issued through GDRs or ADRs."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium received on shares issued through GDRs or ADRs."
                                }
                            }
                        },
                        otherissuevaluethatarenotproperlymentioned: {
                            type: "object",
                            description: "Details of other equity share issues that do not fall under the separately listed issue categories.",
                            properties: {
                                otherEquityShares: {
                                    type: "string",
                                    description: "Details or number of other equity shares issued that are not covered by the specified issue categories."
                                }
                            }
                        },
                        Issuesofshares: {
                            type: "object",
                            description: "Details of other issues of shares recorded under this category.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of shares issued under this category."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of shares issued under this category."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of shares issued under this category."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium received on shares issued under this category."
                                }
                            }
                        },
                        "Re-issueofforfeitedshares": {
                            type: "object",
                            description: "Shares reissued by the company after they were previously forfeited.",
                            properties: {
                                numberOfShares: {
                                    type: "string",
                                    description: "Number of forfeited shares reissued by the company."
                                },
                                totalNominalAmount: {
                                    type: "string",
                                    description: "Total nominal or face value of forfeited shares reissued."
                                },
                                totalPaidUpAmount: {
                                    type: "string",
                                    description: "Total paid-up amount of forfeited shares reissued."
                                },
                                totalPremiumAmount: {
                                    type: "string",
                                    description: "Total securities premium associated with the reissued forfeited shares."
                                }
                            }
                        }
                    }
                }
            }
        }
    }
};

module.exports = extractionSchema;
