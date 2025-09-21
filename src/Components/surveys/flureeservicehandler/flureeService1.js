import axios from 'axios';
import { getToken } from '../../Register.js';

// Define the FlureeService class to handle survey and response data transactions to FlureeDB
class flureeService1 {
    constructor() {
        this.surveyUrl = "http://localhost:8090";  // FlureeDB base URL
        this.ledgerNetwork = "whitefield";         // Network name (should match your FlureeDB setup)
        this.ledgerId = `${this.ledgerNetwork}/water-crisis`;  // Complete ledger identifier
        this.transactUrl = `${this.surveyUrl}/fdb/${this.ledgerId}/transact`;  // FlureeDB transaction endpoint

        // Placeholder for dynamic IDs
        this.dynamicIDs = {
            tom_id: null,
            sam_id: null,
            jerry_id: null,
            question_satisfaction_rating: null,
            question_supply_issues: null,
            question_primary_water_source: null,
            question_water_purifier_usage: null,
            question_crisis_impact: null,
            question_short_term_suggestions: null,
            question_long_term_suggestion: null,
            question_overall_rating: null,
        };
    }

    // Method to fetch dynamic IDs from FlureeDB
    async fetchDynamicIDs() {
        try {
            // Query to fetch question IDs
            const questionQueryUrl = `${this.surveyUrl}/fdb/${this.ledgerId}/query`;
            const questionQueryData = {
                "select": ["_id", "id"],
                "from": "question"  // Collection for questions
            };

            const questionResponse = await axios.post(questionQueryUrl, questionQueryData, {
                headers: {
                    "Content-Type": "application/json"
                }
            });

            // Map question IDs based on the schema
            questionResponse.data.forEach((entry) => {
                switch (entry._id) {
                    case "question$1": this.dynamicIDs.question_satisfaction_rating = entry.id; break;
                    case "question$2": this.dynamicIDs.question_supply_issues = entry.id; break;
                    case "question$3": this.dynamicIDs.question_primary_water_source = entry.id; break;
                    case "question$4": this.dynamicIDs.question_water_purifier_usage = entry.id; break;
                    case "question$5": this.dynamicIDs.question_crisis_impact = entry.id; break;
                    case "question$6": this.dynamicIDs.question_short_term_suggestions = entry.id; break;
                    case "question$7": this.dynamicIDs.question_long_term_suggestion = entry.id; break;
                    case "question$8": this.dynamicIDs.question_overall_rating = entry.id; break;
                    default: console.log("idk"); break;
                }
            });

            // Query to fetch respondent IDs (Tom, Sam, and Jerry)
            const respondentQueryData = {
                "select": ["_id", "id", "username"],  // Assuming there's a "name" field in the respondent collection
                "from": "_user"  // Collection for respondents
            };

            const respondentResponse = await axios.post(questionQueryUrl, respondentQueryData, {
                headers: {
                    "Content-Type": "application/json"
                }
            });

            // Map respondent IDs based on their names
            respondentResponse.data.forEach((entry) => {
                switch (entry.username) {
                    case "Tom": this.dynamicIDs.tom_id = entry.id; break;
                    case "Sam": this.dynamicIDs.sam_id = entry.id; break;
                    case "Jerry": this.dynamicIDs.jerry_id = entry.id; break;
                    default: console.log("idk"); break;
                }
            });

            console.log("Dynamic IDs fetched successfully:", this.dynamicIDs);
        } catch (error) {
            console.error("Error fetching dynamic IDs:", error);
        }
    }

    // Update transform methods to use dynamic IDs
    transformSurveyJSON(surveyJSON) {
        const transformedJSON = [];
        transformedJSON.push({
            "_id": "survey$1",
            "title": surveyJSON.title,
            "description": surveyJSON.description,
            "surveyor": this.dynamicIDs.sam_id,
            "questions": ["question$1", "question$2", "question$3", "question$4", "question$5", "question$6", "question$7", "question$8"]
        });

        surveyJSON.pages[0].elements.forEach((element, index) => {
            let questionObj = {
                "_id": `question$${index + 1}`,
                "title": element.title,
            };

            if (element.type === "rating") {
                questionObj.type = "rating";
            } else if (element.type === "radiogroup" || element.type === "dropdown") {
                questionObj.type = "mcq";
                questionObj.options = element.choices || ["Yes", "No"];
            } else if (element.type === "boolean") {
                questionObj.type = "mcq";
                questionObj.options = ["Yes", "No"];
            } else if (element.type === "comment" || element.type === "multipletext") {
                questionObj.type = "short_answer";
            }
        });
        return transformedJSON;
    }

    // Transform Response JSON function
    transformResponseJSON(responseJSON) {
        return [
            { "_id": "response$1", "answer": responseJSON.water_supply_satisfaction.toString(), "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932736 },
            { "_id": "response$2", "answer": responseJSON.frequency_of_water_issues, "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932737 },
            { "_id": "response$3", "answer": responseJSON.primary_water_source, "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932738 },
            { "_id": "response$4", "answer": responseJSON.use_of_water_purifier ? "Yes" : "No", "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932739 },
            { "_id": "response$5", "answer": responseJSON.impact_of_crisis, "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932740 },
            { "_id": "response$6", "answer": responseJSON.suggestions_for_improvement.short_term_solutions, "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932741 },
            { "_id": "response$7", "answer": responseJSON.suggestions_for_improvement.long_term_solutions, "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932742 },
            { "_id": "response$8", "rating": responseJSON.rate_us, "respondent": this.dynamicIDs.jerry_id, "questions": 369435906932743 }
        ];
    }

    // Function to send transformed survey JSON data to FlureeDB
    async sendSurveyToFluree(transformedSurveyData, jwtToken) {
        try {
            // Post the transformed survey data to the Fluree transact endpoint
            const response = await axios.post(this.transactUrl, transformedSurveyData, {
                headers: {
                    "Content-Type": "application/json"
                }
            });
            console.log("Survey data sent successfully:", response.data);  // Log the response
            return response.data;  // Return response data on success
        } catch (error) {
            console.error("Error sending survey data to Fluree:", error);  // Log any errors
            throw error;  // Rethrow the error for further handling
        }
    }

    // Function to send transformed response JSON data to FlureeDB
    async sendSurveyResponseToFluree(responseJSON, jwtToken, respondentID = this.jerry_id) {
        //transforming the surveyJSON to fluree request
        const transformedResponseData = this.transformResponseJSON(responseJSON, respondentID);
        try {
            // Post the transformed response data to the Fluree transact endpoint
            const response = await axios.post(this.transactUrl, transformedResponseData, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${getToken()}`  // JWT for authorization
                }
            });
            console.log("Response data sent successfully:", response.data);  // Log the response
            return response.data;  // Return response data on success
        } catch (error) {
            console.error("Error sending response data to Fluree:", error);  // Log any errors
            throw error;  // Rethrow the error for further handling
        }
    }
}

// Export an instance of the FlureeService class
export default new flureeService1();
