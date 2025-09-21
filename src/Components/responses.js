import React, { useEffect, useState } from 'react';
import Logo from '../Assets/Logo_2.png';
import BannerBackground from "../Assets/home-banner-background.png";

const ResponseList = ({ loading, error, responses, title }) => (
  <div className="responses-list">
    <h3>{title}</h3>
    {loading ? (
      <p>Loading...</p>
    ) : error ? (
      <p className="error">{error}</p>
    ) : responses.length > 0 ? (
      responses.map((answer, index) => <p key={index}>{answer}</p>)
    ) : (
      <p>No responses found.</p>
    )}
  </div>
);

const SurveyResponses = () => {
  const [responsesData, setResponsesData] = useState([
    { responses: [], loading: true, error: null },
    { responses: [], loading: true, error: null },
    { responses: [], loading: true, error: null }
  ]);

  const fetchSurveyResponses = async (index, questionId) => {
    try {
      const response = await fetch('http://localhost:8090/fdb/whitefield/water-crisis/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          "select": ["response/answer"],
          "from": "response",
          "where": `response/questions = ${questionId}`
        }),
      });

      if (!response.ok) throw new Error(`Error: ${response.statusText}`);

      const data = await response.json();
      const answers = data.map(item => item["response/answer"]);

      setResponsesData(prevData =>
        prevData.map((item, idx) =>
          idx === index ? { responses: answers, loading: false, error: null } : item
        )
      );
    } catch (err) {
      setResponsesData(prevData =>
        prevData.map((item, idx) =>
          idx === index ? { responses: [], loading: false, error: 'Failed to fetch responses.' } : item
        )
      );
    }
  };

  useEffect(() => {
    fetchSurveyResponses(0, 369435906932740);
    fetchSurveyResponses(1, 369435906932741);
    fetchSurveyResponses(2, 369435906932742);
  }, []);

  return (
    <div className="survey-container">
      <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
        <h2 className="register-heading">Details</h2>
      </header>
      <div className="home-bannerImage-container">
        <img src={BannerBackground} alt="Banner Background" />
      </div>
      <ResponseList loading={responsesData[0].loading} error={responsesData[0].error} responses={responsesData[0].responses} title=" How has the water crisis affected your daily life or business operations?" /> <br></br> <br></br>
      <ResponseList loading={responsesData[1].loading} error={responsesData[1].error} responses={responsesData[1].responses} title=" Do you have any suggestions on how the water crisis in Whitefield can be resolved?" /><br></br>
      <ResponseList loading={responsesData[2].loading} error={responsesData[2].error} responses={responsesData[2].responses} title="Do you have any suggestions on how the water crisis in Whitefield can be resolved?" /><br></br>
    </div>

  );
};

export default SurveyResponses;
