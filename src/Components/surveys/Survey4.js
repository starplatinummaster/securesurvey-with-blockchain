import React, { useState } from "react";
import { Survey } from "survey-react-ui";
import { Model } from "survey-core";
import "survey-core/defaultV2.css";
import axios from "axios";

const Survey1 = () => {
  // Define the survey JSON
  const surveyJSON = {
        title: "Indiranagar's Noise Problem Survey",
        description: "This survey aims to understand how nightlife culture in Indiranagar has affected the peace and noise levels in the area.",
        pages: [
          {
            name: "page1",
            elements: [
              {
                type: "rating",
                name: "noise_level",
                title: "How would you rate the noise level in Indiranagar during nightlife hours (8 PM to 2 AM)?",
                isRequired: true,
                minRateDescription: "Very Quiet",
                maxRateDescription: "Extremely Noisy",
                rateValues: [1, 2, 3, 4, 5]
              },
              {
                type: "multipletext",
                name: "personal_impact",
                title: "How has the noise from nightlife affected your daily routine? (Provide short answers)",
                isRequired: true,
                items: [
                  { name: "sleep", title: "Sleep" },
                  { name: "work", title: "Work/Study" },
                  { name: "relaxation", title: "Relaxation/Leisure" }
                ]
              },
              {
                type: "matrixdropdown",
                name: "problem_sources",
                title: "What are the main sources of noise in Indiranagar’s nightlife? (Rate the severity of each)",
                isRequired: true,
                columns: [
                  { name: "severity", title: "Severity", cellType: "dropdown", choices: ["Low", "Medium", "High"] }
                ],
                rows: [
                  { value: "music", text: "Loud music from bars/clubs" },
                  { value: "traffic", text: "Traffic congestion" },
                  { value: "people", text: "Crowds/people talking loudly" },
                  { value: "construction", text: "Construction activities" }
                ]
              },
              {
                type: "comment",
                name: "mitigation_suggestions",
                title: "What measures would you suggest to reduce the noise problem in Indiranagar?",
                isRequired: false,
                placeholder: "Share your thoughts on what could help reduce the noise levels."
              },
              {
                type: "boolean",
                name: "support_for_regulation",
                title: "Would you support stricter noise regulations for nightlife establishments in Indiranagar?",
                isRequired: true,
                labelTrue: "Yes",
                labelFalse: "No"
              },
              {
                type: "dropdown",
                name: "residency_duration",
                title: "How long have you been residing in Indiranagar?",
                isRequired: true,
                choices: [
                  "Less than 1 year",
                  "1-3 years",
                  "3-5 years",
                  "More than 5 years"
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
    axios.post('/api/survey/Survey4', surveyResult)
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
