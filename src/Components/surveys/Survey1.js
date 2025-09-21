import React, { useState} from "react";
import { Survey } from "survey-react-ui";
import { Model } from "survey-core";
import axios from 'axios';
import flureeService1 from "../surveys/flureeservicehandler/flureeService1";
import "survey-core/defaultV2.css";

const Survey1 = () => {
  // Define the survey JSON
  const surveyJSON = {
    title: "Whitefield Water Crisis Survey 🗣🗣🗣",
    description: "This survey aims to understand the impact of the ongoing water crisis in Whitefield, Bengaluru, and gather residents' opinions and experiences.",
    pages: [
      {
        name: "page1",
        elements: [
          {
            type: "rating",
            name: "water_supply_satisfaction",
            title: "How satisfied are you with the current water supply in your area?",
            isRequired: true,
            minRateDescription: "Very Unsatisfied",
            maxRateDescription: "Very Satisfied",
            rateMax: 5,
          },
          {
            type: "radiogroup",
            name: "frequency_of_water_issues",
            title: "How often do you face water supply issues (e.g., shortage, cuts)?",
            isRequired: true,
            choices: ["Every day", "Several times a week", "Once a week", "Rarely", "Never"],
          },
          {
            type: "dropdown",
            name: "primary_water_source",
            title: "What is your primary source of water?",
            isRequired: true,
            choices: ["Municipal Supply", "Borewell", "Water Tankers", "Other (Please specify)"],
          },
          {
            type: "boolean",
            name: "use_of_water_purifier",
            title: "Do you use a water purifier in your household?",
            isRequired: true,
          },
          {
            type: "comment",
            name: "impact_of_crisis",
            title: "How has the water crisis affected your daily life or business operations?",
            isRequired: true,
            rows: 4,
          },
          {
            type: "multipletext",
            name: "suggestions_for_improvement",
            title: "Do you have any suggestions on how the water crisis in Whitefield can be resolved?",
            isRequired: true,
            items: [
              { name: "short_term_solutions", title: "Short-term Solutions" },
              { name: "long_term_solutions", title: "Long-term Solutions" },
            ],
          },
          {
            type: "rating",
            name: "rate_us",
            title: "On a scale of 1 to 10, how do you rate us?",
            isRequired: true,
            minRateDescription: "Very Unsatisfied",
            maxRateDescription: "Very Satisfied",
            rateMax: 10,
          },
        ],
      },
    ],
  };

  // Create a survey model
  const survey = new Model(surveyJSON);

  // State to manage survey completion and data storage
  const [surveyCompleted, setSurveyCompleted] = useState(false);
  const [storedData,setStoredData] = useState(null);

  const jwtToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ3aGl0ZWZpZWxkL3dhdGVyLWNyaXNpcyIsInN1YiI6IlRmRW5xZHc5UDd5OTZyaEpSVkVtanliZkVYQ1FxWEF2aERHIiwiZXhwIjoxNzYyNjI4NzA3NzIxLCJpYXQiOjE3MzEwOTI3MDc3MjEsInByaSI6Ijk3ZGU5NzNmMDNmNzI2NjA5NjNiZjFhMTI2NDZkMzA4ZWUwZDJmNDI3MTQzMTQxYTk3OTBjOTRmOTU4ZGYzM2NlNzZhOGE4NWE1NWFhNmE2MzBjNTVmNDhkNGI0NzY4YmM1ODljNDhjYWRhNTEwMzI3NTM5MjRjM2NiOWIyMjNjY2JjZWU1M2EwZDgzNjdjMmQ0NTA4NTY5MWM5ZTcwNTIifQ.itVS5vDWEy5mKwZ6Ys5N5stacAczYoonEVXqM76P8rc"; 
  // Handle survey completion
  survey.onComplete.add((result) => {
    console.log("Survey Results: ", result.data);
    const surveyResult = result.data;

    // Send the survey result to the backend server
    axios.post('/api/survey/Survey1', surveyResult)
      .then(response => {
        alert("Records saved.");
        console.log("Response saved on the server:", response.data);
        // Set surveyCompleted to true and store the result in state for UI
        setSurveyCompleted(true);
        setStoredData(surveyResult);

        return flureeService1.sendSurveyResponseToFluree(surveyResult, jwtToken); //sending data to flureeService1
      })
      .catch(error => {
        console.error("Error sending response to Fluree:", error);
        alert("An error occurred while saving your response to Fluree.", error);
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
