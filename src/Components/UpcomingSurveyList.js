import React from "react";
import Lake from "../Assets/Lake.png"
import BannerBackground from "../Assets/home-banner-background.png";
import AboutBackground from "../Assets/about-background.png";
import Bannerghatta from "../Assets/Bannerghatta.png";
import TechHub from "../Assets/TechHub.png";
import MGroad from "../Assets/MGroad.png";
import Garbage from "../Assets/Garbage.png";
import Flood from "../Assets/Flood.png";
import Logo from '../Assets/Logo_2.png'; 

const UpcomingSurveyList = () => {
  const UpcomingSurveyData = [
    {
      image: Lake,
      title: "Bellandur Lake Crisis",
      text: "How Has Toxic Foam and Water Pollution Affected Nearby Communities?",
    },
    {
      image: Bannerghatta,
      title: "Bannerghatta National Park Under Threat",
      text: "Is Urban Sprawl Pushing Wildlife to the Brink?",
    },
    {
      image: TechHub,
      title: "Electronic City’s Traffic Congestion",
      text: " Is Bengaluru’s Tech Hub Suffocating?",
    },
    {
      image: MGroad,
      title: "MG Road Air Quality",
      text: "Are Commercial Zones in Bengaluru More Polluted Than Residential Areas?",
    },
    {
      image: Garbage,
      title: "Bangalore South’s Garbage Dumping Problem",
      text: "Are Illegal Landfills Destroying the Neighborhood?",
    },
    {
      image: Flood,
      title: "Bengaluru’s Outer Ring Road Flooding",
      text: "Are Local Drainage Systems Failing Rapid Expansion?",
    },
  ];

  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
    </header>
    <div className="work-section-wrapper">
      <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="Banner Background" />
        </div>
        <div className="about-background-image-container">
        <img src={AboutBackground} alt="" />
      </div>
      <div className="work-section-top">
        <p className="primary-subheading">Survey coming soon</p>
        <h3 className="primary-heading">Upcoming Surveys</h3>
      </div>
      <div className="work-section-bottom">
        {UpcomingSurveyData.map((data) => (
          <div className="work-section-info" key={data.title}>
            <div className="info-boxes-img-container">
              <img src={data.image} alt="" />
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default UpcomingSurveyList;
