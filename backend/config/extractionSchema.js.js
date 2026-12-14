const extractionSchema = {
    type: "object",
    properties: {
        boardreporttext: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    Board_company: {
                        type: "array",
                        items: {
                            type: "object",
                            properties: {
                                "company name": { type: "string" },
                                cin: { type: "string" },
                                type: { type: "string" }
                            }
                        }
                    },
                    Board_directors: {
                        type: "array",
                        items: {
                            type: "object",
                            properties: {
                                din: { type: "string" },
                                name: { type: "string" },
                                date: { type: "string" },
                                place: { type: "string" }
                            }
                        }
                    }
                }
            }
        },

        signatory_details: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    din: { type: "string" },
                    name: { type: "string" },
                    date: { type: "string" },
                    place: { type: "string" }
                }
            }
        },

        websitename: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    websitename: { type: "string" }
                }
            }
        },

        meeting_boardofdirectors: {
            type: "object",
            properties: {
                total_meetings_held: { type: "number" },
                meetings: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            serial_number: { type: "number" },
                            date: { type: "string" },
                            board_strength: { type: "number" },
                            directors_present: { type: "number" },
                            percentage_attendance: { type: "string" }
                        }
                    }
                }
            }
        },

        attendance_of_directors: {
            type: "array",
            items: { type: "object", properties: {} }
        },

        committee_meetings: {
            type: "object",
            properties: {
                total_meetings_held: { type: "number" },
                meetings: {
                    type: "array",
                    items: { type: "object", properties: {} }
                }
            }
        },

        Directors_Responsibility_statement: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        auditor_reported_frauds: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        independent_director_declaration: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        director_appointment_remuneration_disclosure: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        statutory_auditor_remarks: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    sr_no: { type: "number" },
                    auditor_remark: { type: "string" },
                    director_comment: { type: "string" }
                }
            }
        },

        secretarial_auditor_remarks: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    sr_no: { type: "number" },
                    auditor_remark: { type: "string" },
                    director_comment: { type: "string" }
                }
            }
        },

        section_186_details: {
            type: "object",
            properties: {
                loan_or_guarantee_given: { type: "string" },
                "company_undersection186(11)": { type: "string" },
                reportable_transaction: { type: "string" },
                non_reportable_reason: { type: "string" }
            }
        },

        company_state_description: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        reserves_transfer: {
            type: "object",
            properties: {
                description: { type: "string" },
                amount_in_inr: { type: "string" }
            }
        },

        dividend_recommendation: {
            type: "object",
            properties: {
                description: { type: "string" },
                amount_in_inr: { type: "number" }
            }
        },

        material_changes_post_fy: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        risk_management_policy: {
            type: "object",
            properties: {
                content: { type: "string" }
            }
        },

        rule_8_8a_disclosures: {
            type: "object",
            properties: {
                technology_absorption: { type: "string" },
                energy_conservation: { type: "string" },
                foreign_exchange_earnings_outgo: { type: "string" },
                subsidiary_performance: { type: "string" },

                rule_8_5_disclosures: {
                    type: "object",
                    properties: {
                        subsidiary_changes: { type: "string" },
                        independent_director_opinion: { type: "string" },
                        internal_financial_controls: { type: "string" },
                        cost_records_maintenance: { type: "string" },
                        ibc_proceedings: { type: "string" },
                        valuation_difference: { type: "string" },
                        financial_summary: { type: "string" },
                        change_in_nature_of_business: { type: "string" },
                        directors_kmp_changes: { type: "string" }
                    }
                },

                deposits_disclosures: {
                    type: "object",
                    properties: {
                        accepted: { type: "string" },
                        unpaid_or_unclaimed: { type: "string" },
                        default_beginning: { type: "string" },
                        default_max: { type: "string" },
                        default_end: { type: "string" },
                        cases_default_beginning: { type: "string" },
                        cases_default_max: { type: "string" },
                        cases_default_end: { type: "string" },
                        non_compliant_deposits: { type: "string" }
                    }
                },

                significant_orders: { type: "string" },

                board_evaluation_statement: { type: "string" },

                statutory_compliances: {
                    type: "object",
                    properties: {
                        sexual_harassment: {
                            type: "object",
                            properties: {
                                compliance_statement: { type: "string" },
                                complaints_received: { type: "number" },
                                complaints_disposed: { type: "number" },
                                complaints_beyond_90_days: { type: "number" }
                            }
                        },
                        maternity_benefit_compliance: { type: "string" }
                    }
                },

                employee_count: {
                    type: "object",
                    properties: {
                        female: { type: "number" },
                        male: { type: "number" },
                        transgender: { type: "number" }
                    }
                }
            }
        },

        other_matters: {
            type: "array",
            items: { type: "object", properties: {} }
        },

        related_party_transaction: {
            type: "string"
        },

        holding_subsidiary: {
            type: "object",
            properties: {
                number_of_company: { type: "number" },
                meetings: {
                    type: "array",
                    items: { type: "object", properties: {} }
                }
            }
        },

        managerial_personnel: {
            type: "object",
            properties: {
                Number_Directors_and_Key_managerial_personnel: {
                    type: "number"
                },
                meetings: {
                    type: "array",
                    items: { type: "object", properties: {} }
                }
            }
        },

        managerial_personnel_during_the_year: {
            type: "object",
            properties: {
                Number_Directors_and_Key_managerial_personnel: {
                    type: "number"
                },
                meetings: {
                    type: "array",
                    items: { type: "object", properties: {} }
                }
            }
        },

        share_capital: {
            type: "object",
            properties: {
                totalquantityequitysharespriviousyear: { type: "string" },
                totalequitysharespriviousyearrupeesvalue: { type: "number" },
                totalequitysharespriviousyearrupees: { type: "string" },
                totalPremiumequitysharespriviousyearrupees: { type: "string" },
                totalquantitypreferensesharespriviousyear: { type: "string" },
                totalpreferensesharespriviousyearrupeesvalue: { type: "number" },
                totalpreferensesharespriviousyearrupees: { type: "string" },
                totalPremiumPreferencesharespriviousyearrupees: { type: "string" },

                currentYearShareChanges: {
                    type: "object",
                    properties: {
                        publicIssue: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        rightsIssue: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        bonusIssue: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        "privatePlacement/Preferential allotment": {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        esops: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        sweatEquity: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        conversionOfPreferenceShares: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        conversionOfDebentures: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        gdrsOrAdrs: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        otherissuevaluethatarenotproperlymentioned: {
                            type: "object",
                            properties: {
                                otherEquityShares: { type: "string" }
                            }
                        },
                        Issuesofshares: {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        },
                        "Re-issueofforfeitedshares": {
                            type: "object",
                            properties: {
                                numberOfShares: { type: "string" },
                                totalNominalAmount: { type: "string" },
                                totalPaidUpAmount: { type: "string" },
                                totalPremiumAmount: { type: "string" }
                            }
                        }
                    }
                }
            }
        }
    }
};

module.exports = extractionSchema;