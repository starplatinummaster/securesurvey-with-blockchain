import React, { useState } from "react";
import { Survey } from "survey-react-ui";
import { Model } from "survey-core";
import axios from 'axios';
import "survey-core/defaultV2.css";

const Survey1 = () => {
  // Define the survey JSON
  const surveyJSON = {
        title: "Disappearing Lakes of Koramangala Survey",
        description: "This survey aims to understand public opinions on the disappearing lakes in Koramangala and their impact on the environment and community.",
        pages: [
          {
            name: "page1",
            elements: [
              {
                type: "rating",
                name: "importance_of_lakes",
                title: "How important do you think the lakes in Koramangala are to the environment and local community?",
                isRequired: true,
                minRateDescription: "Not Important",
                maxRateDescription: "Very Important",
                rateMax: 5
              },
              {
                type: "radiogroup",
                name: "awareness_of_lake_disappearance",
                title: "How aware are you of the disappearing lakes in Koramangala?",
                isRequired: true,
                choices: [
                  "Very aware",
                  "Somewhat aware",
                  "Not aware at all"
                ]
              },
              {
                type: "checkbox",
                name: "causes_of_lake_disappearance",
                title: "What do you think are the main causes of the disappearing lakes in Koramangala? (Select all that apply)",
                isRequired: true,
                choices: [
                  "Urbanization and construction",
                  "Pollution",
                  "Encroachments",
                  "Neglect by authorities",
                  "Climate change",
                  "Other (Please specify)"
                ]
              },
              {
                type: "boolean",
                name: "willingness_to_support_conservation",
                title: "Would you be willing to support or participate in lake conservation efforts?",
                isRequired: true
              },
              {
                type: "comment",
                name: "impact_of_disappearing_lakes",
                title: "In your opinion, how has the disappearance of lakes affected the community and environment in Koramangala?",
                isRequired: false,
                rows: 4
              },
              {
                type: "multipletext",
                name: "suggestions_for_lake_conservation",
                title: "What measures do you suggest to prevent further lake loss in Koramangala?",
                isRequired: false,
                items: [
                  {
                    name: "short_term_measures",
                    title: "Short-term Measures"
                  },
                  {
                    name: "long_term_measures",
                    title: "Long-term Measures"
                  }
                ]
              }
            ]
          }
        ]
      }      

  // Create a survey model
  const survey = new Model(surveyJSON);

  // Optional: Handle survey completion
  const [surveyCompleted, setSurveyCompleted] = useState(false);
  const [storedData,setStoredData] = useState(null);

  // Handle survey completion
  survey.onComplete.add((result) => {
    console.log("Survey Results: ", result.data);
    const surveyResult = result.data;

    // Send the survey result to the backend server
    axios.post('/api/survey/Survey2', surveyResult)
      .then(response => {
        alert("Records saved.");
        console.log("Response saved on the server:", response.data);
        // Set surveyCompleted to true and store the result in state for UI
        setSurveyCompleted(true);
        setStoredData(surveyResult);
      })
      .catch(error => {
        console.error("Error saving response to the server:", error);
        console.error("Error details:", error.response);
        alert("An error occurred while saving your response. Please try again later.");
      });
  });

  return (
    <div>
      {!surveyCompleted ? (
        <Survey model={survey} />
      ) : (
        <p>Thank you for participating in the survey!</p>
      )}
    </div>
  );
};

export default Survey1;
