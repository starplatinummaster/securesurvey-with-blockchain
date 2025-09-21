import React from "react";
import AboutBackground from "../Assets/about-background.png";
import AboutBackgroundImage from "../Assets/about-background-image.png";
import { BsFillPlayCircleFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import Logo from '../Assets/Logo_2.png'; 

const About = () => {
  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
      </header>
    <div className="about-section-container">
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="" />
      </div>
      <div className="about-section-image-container">
        <img src={AboutBackgroundImage} alt="" />
      </div>
      <div className="about-section-text-container">
        <p className="primary-subheading">About</p>
        <h3 className="primary-heading">
          Revolutionize Your Surveys with Our Secure and Intuitive Platform
        </h3>
        <p className="primary-text">
          Our survey platform offers a comprehensive solution for creating, conducting, and analyzing surveys, providing users with a seamless and secure experience from start to finish.
        </p>
        <div className="about-buttons-container">
  <div className="top-buttons">
    <button 
      className="secondary-button">Learn More</button>
    <button className="watch-video-button">
      <BsFillPlayCircleFill /> Watch Video
    </button>
  </div>
  <div className="bottom-buttons">
    <Link to="/work">
      <button 
        className="secondary-button">Create Survey
      </button>
    </Link>
    <Link to="/topsurveylist">
      <button 
        className="secondary-button">Start the Survey
      </button>
    </Link>
  </div>
</div>

      </div>
    </div>
    </>
  );
};

export default About;
