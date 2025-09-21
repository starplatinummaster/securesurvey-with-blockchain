import React, { useState } from "react";
import { Survey } from "survey-react-ui";
import { Model } from "survey-core";
import "survey-core/defaultV2.css";
import axios from "axios";

const Survey1 = () => {
  // Define the survey JSON
  const surveyJSON = {
        title: "Cubbon Park or Concrete Jungle? Survey",
        description: "This survey seeks to gather opinions on the effects of urbanization on Bengaluru's iconic green spaces like Cubbon Park.",
        pages: [
          {
            name: "page1",
            elements: [
              {
                type: "imagepicker",
                name: "cubbon_park_changes",
                title: "Which image best represents the changes you've seen in Cubbon Park over the years?",
                isRequired: true,
                choices: [
                  { value: "greener", imageLink: "https://wallpapers.com/images/high/shrek-funny-pictures-y4hz32kymyja67k3.webp" },
                  { value: "less_green", imageLink: "https://i.pinimg.com/originals/49/0c/f2/490cf260ed7d1d05efdb1449dc90b76a.jpg" },
                  { value: "concrete", imageLink: "https://i.redd.it/m5r25or8dd331.jpg" }
                ],
                showLabel: true
              },
              {
                type: "matrix",
                name: "urbanization_effects",
                title: "How has urbanization impacted the following aspects of Cubbon Park?",
                isRequired: true,
                columns: [
                  "No Impact",
                  "Slight Impact",
                  "Moderate Impact",
                  "Severe Impact"
                ],
                rows: [
                  { value: "tree_cover", text: "Tree Cover" },
                  { value: "wildlife", text: "Wildlife" },
                  { value: "air_quality", text: "Air Quality" },
                  { value: "public_space", text: "Available Public Space" }
                ]
              },
              {
                type: "dropdown",
                name: "frequency_of_visits",
                title: "How often do you visit Cubbon Park?",
                isRequired: true,
                choices: [
                  "Daily",
                  "Weekly",
                  "Monthly",
                  "Rarely",
                  "Never"
                ]
              },
              {
                type: "file",
                name: "upload_park_photo",
                title: "If you have any recent photos of Cubbon Park, please upload them here.",
                isRequired: false,
                maxSize: 102400,  // 100 KB max size
                allowedFileTypes: ["image/jpeg", "image/png"]
              },
              {
                type: "ranking",
                name: "priorities_for_conservation",
                title: "Rank the following priorities for conserving Cubbon Park amid urbanization:",
                isRequired: true,
                choices: [
                  "Preserve tree cover",
                  "Enhance public accessibility",
                  "Improve waste management",
                  "Promote biodiversity",
                  "Regulate construction around the park"
                ]
              },
              {
                type: "signaturepad",
                name: "your_signature",
                title: "Please provide your signature to show your support for conservation efforts."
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
