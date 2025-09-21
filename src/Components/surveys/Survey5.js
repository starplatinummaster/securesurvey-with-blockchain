import React, { useState } from "react";
import { Survey } from "survey-react-ui";
import { Model } from "survey-core";
import "survey-core/defaultV2.css";
import axios from "axios";

const Survey1 = () => {
  // Define the survey JSON
  const surveyJSON = {
        title: "Kaggadasapura Lake Water Contamination Survey",
        description: "This survey aims to assess the impact of water contamination in Kaggadasapura Lake on the neighborhood's health and lifestyle.",
        pages: [
          {
            name: "page1",
            elements: [
              {
                type: "boolean",
                name: "awareness_of_issue",
                title: "Are you aware of water contamination issues in Kaggadasapura Lake?",
                isRequired: true,
                labelTrue: "Yes",
                labelFalse: "No"
              },
              {
                type: "rating",
                name: "concern_level",
                title: "How concerned are you about the water contamination in Kaggadasapura Lake?",
                isRequired: true,
                minRateDescription: "Not Concerned",
                maxRateDescription: "Extremely Concerned",
                rateValues: [1, 2, 3, 4, 5]
              },
              {
                type: "multipletext",
                name: "health_impacts",
                title: "What health issues have you or your family experienced that you believe are related to water contamination? (Provide short answers)",
                isRequired: true,
                items: [
                  { name: "issue1", title: "Health Issue 1" },
                  { name: "issue2", title: "Health Issue 2" },
                  { name: "issue3", title: "Health Issue 3" }
                ]
              },
              {
                type: "dropdown",
                name: "water_source",
                title: "What is your primary source of drinking water?",
                isRequired: true,
                choices: [
                  "Municipal Supply",
                  "Borewell",
                  "Filtered Water",
                  "Packaged Drinking Water",
                  "Other"
                ]
              },
              {
                type: "comment",
                name: "contamination_sources",
                title: "What do you believe are the main sources of contamination in Kaggadasapura Lake?",
                isRequired: false,
                placeholder: "Share your thoughts on potential pollution sources."
              },
              {
                type: "checkbox",
                name: "action_taken",
                title: "Have you taken any actions to mitigate the effects of water contamination? (Select all that apply)",
                isRequired: false,
                choices: [
                  "Boiling drinking water",
                  "Using water filters",
                  "Avoiding lake water for recreational use",
                  "Contacting local authorities",
                  "Participating in community awareness programs"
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
    axios.post('/api/survey/Survey5', surveyResult)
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
