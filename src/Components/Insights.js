import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Insight_BG from '../Assets/insights_bg.png';
import BannerBackground from "../Assets/home-banner-background.png";
import Whitefield from "../Assets/Whitefield.png";
import Koramangala from "../Assets/Koramangala.png";
import Cubbon from "../Assets/Cubbon.png";
import Indiranagar from "../Assets/Indiranagar.png";
import Water from "../Assets/Water.png";
import Forest from "../Assets/Forest.png";
import { FaSearch } from "react-icons/fa";
import Logo from '../Assets/Logo_2.png';

const surveys = [
  { id: 1, name: "Whitefield’s Water Woes", image: Whitefield },
  { id: 2, name: "Disappearing Lakes of Koramangala", image: Koramangala },
  { id: 3, name: "Cubbon Park or Concrete Jungle?", image: Cubbon },
  { id: 4, name: "Indiranagar’s Noise Problem", image: Indiranagar },
  { id: 5, name: "Kaggadasapura Lake", image: Water },
  { id: 6, name: "Richmond Town’s Tree Cover Decline", image: Forest },
];

const SurveyList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const filteredSurveys = surveys.filter((survey) =>
    survey.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
        <h2 className="register-heading">Results & Analytics!</h2>
      </header>
      <div className="survey-container">
        <div className="search-bar-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="search survey"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="Banner Background" />
        </div>
        <div className="insight-image-section">
          <img src={Insight_BG} alt="insight element" />
        </div>
        {filteredSurveys.map((survey) => (
          <div key={survey.id} className="survey-box">
            <img src={survey.image} alt={survey.name} className="survey-image" />
            <h3>{survey.name}</h3>
            <div className="button-group">
              <button
                onClick={() => navigate(`/insights/${survey.id}`)}>View Insights
              </button>
              <button
                onClick={() => navigate(`/responses/${survey.id}`)}>View Responses
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SurveyList;

