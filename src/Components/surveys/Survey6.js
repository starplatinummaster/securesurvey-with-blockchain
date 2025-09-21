import React, { useState } from "react";
import { Survey } from "survey-react-ui";
import { Model } from "survey-core";
import "survey-core/defaultV2.css";
import axios from "axios";
const Survey1 = () => {
  // Define the survey JSON
  const surveyJSON = {
        title: "Richmond Town Tree Cover Decline Survey",
        description: "This survey aims to understand public perception regarding the decline of tree cover in Richmond Town and its impact on the community.",
        pages: [
          {
            name: "page1",
            elements: [
              {
                type: "radiogroup",
                name: "tree_cover_awareness",
                title: "Are you aware of the decline in tree cover in Richmond Town?",
                isRequired: true,
                choices: [
                  "Yes, I have noticed it.",
                  "I have heard about it but haven't noticed.",
                  "No, I was not aware."
                ]
              },
              {
                type: "multiplechoice",
                name: "benefits_of_trees",
                title: "What benefits do you think trees provide to your neighborhood? (Select all that apply)",
                isRequired: true,
                choices: [
                  "Improved air quality",
                  "Shade and cooling",
                  "Wildlife habitat",
                  "Aesthetic appeal",
                  "Noise reduction"
                ]
              },
              {
                type: "text",
                name: "impact_on_quality_of_life",
                title: "How do you think the decline in tree cover affects your quality of life? (Share your thoughts)",
                isRequired: true
              },
              {
                type: "dropdown",
                name: "favorite_green_space",
                title: "Which green space in Richmond Town do you enjoy the most?",
                isRequired: false,
                choices: [
                  "Local Park",
                  "Community Garden",
                  "Street Trees"
                ]
              },
              {
                type: "matrix",
                name: "tree_decline_factors",
                title: "Rate the following factors contributing to tree cover decline in Richmond Town.",
                isRequired: true,
                columns: [
                  { value: 1, text: "Not a factor" },
                  { value: 2, text: "Minor factor" },
                  { value: 3, text: "Moderate factor" },
                  { value: 4, text: "Major factor" }
                ],
                rows: [
                  { value: "urbanization", text: "Urbanization" },
                  { value: "pollution", text: "Pollution" },
                  { value: "infrastructure_development", text: "Infrastructure Development" },
                  { value: "lack_of_awareness", text: "Lack of Awareness" },
                  { value: "climate_change", text: "Climate Change" }
                ]
              },
              {
                type: "signaturepad",
                name: "community_commitment",
                title: "Please sign below if you commit to participating in tree planting initiatives.",
                isRequired: false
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
    axios.post('/api/survey/Survey6', surveyResult)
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
