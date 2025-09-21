import React from "react";
import Whitefield from "../Assets/Whitefield.png";
import Koramangala from "../Assets/Koramangala.png";
import Cubbon from "../Assets/Cubbon.png";
import Indiranagar from "../Assets/Indiranagar.png";
import Water from "../Assets/Water.png";
import Forest from "../Assets/Forest.png";
import AboutBackground from "../Assets/about-background.png";
import BannerBackground from "../Assets/home-banner-background.png";
import Logo from '../Assets/Logo_2.png'; 

const TopSurveyList = () => {
  const TopSurveyData = [
    {
      image: Whitefield,
      title: "Whitefield’s Water Woes",
      text: "Is the IT Hub of Bengaluru Sinking in Its Own Sewage?",
      surveyLink: "/Survey1",
      usersFilled: 134,
    },
    {
      image: Koramangala,
      title: "Disappearing Lakes of Koramangala",
      text: "How Much Do Residents Care About the City's Vanishing Water Bodies?",
      surveyLink: "/Survey2",
      usersFilled: 178,
    },
    {
      image: Cubbon,
      title: "Cubbon Park or Concrete Jungle?",
      text: " How Do Bengaluru's Iconic Green Spaces Fare Amid Urbanization?",
      surveyLink: "/Survey3",
        usersFilled: 156,
    },
    {
      image: Indiranagar,
      title: "Indiranagar’s Noise Problem",
      text: "Has Bengaluru’s Nightlife Culture Taken a Toll on Peace?",
      surveyLink: "/Survey4",
      usersFilled: 201,
    },
    {
      image: Water,
      title: "Kaggadasapura Lake",
      text: " Is the Neighborhood Paying the Price for Bengaluru’s Water Contamination?",
      surveyLink: "/Survey5",
      usersFilled: 98,
    },
    {
      image: Forest,
      title: "Richmond Town’s Tree Cover Decline",
      text: "Is One of Bengaluru’s Oldest Areas Losing Its Green Charm?",
      surveyLink: "/Survey6",
      usersFilled: 245,
      
    },
  ];

  return (
    <>
      <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
      </header>
      <div className="work-section-wrapper">
        <div className="about-background-image-container">
          <img src={AboutBackground} alt="" />
        </div>
        <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="Banner Background" />
        </div>
        <div className="work-section-top">
          <p className="primary-subheading">Survey List</p>
          <h3 className="primary-heading">Ongoing Surveys</h3>
        </div>
        <div className="work-section-bottom">
          {TopSurveyData.map((data) => (
            <div className="work-section-info" key={data.title}>
              <div className="info-boxes-img-container">
                <img src={data.image} alt="" />
              </div>
              <h2>{data.title}</h2>
              <p>{data.text}</p>
              <br />
              <button
                className="survey-button"
                onClick={() => window.open(data.surveyLink, "_blank")}
              >
                Participate in the Survey
              </button>
              <br />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TopSurveyList;
