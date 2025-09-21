
import React from 'react';
import { BsFillPlayCircleFill } from 'react-icons/bs';
import AboutBackground from "../Assets/about-background.png";
import AboutBackgroundImage from "../Assets/about-background-image.png";
import Logo from '../Assets/Logo_2.png'; 
import { useNavigate } from 'react-router-dom';

const Create = () => {
  const navigate=useNavigate();
  const handleCreateSurveyClick=()=>{
    navigate('/listwidget')
  };

  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
      </header>
    <div className="about-section-container">
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="About Background" />
      </div>
      <div className="about-section-image-container">
        <img src={AboutBackgroundImage} alt="About Background Image" />
      </div>
      <div className="about-section-text-container">
        <p className="primary-subheading">Create Survey</p>
        <h3 className="primary-heading">
          Revolutionize Your Surveys with Our Secure and Intuitive Platform
        </h3>
        <p className="primary-text">
          Our survey platform offers a comprehensive solution for creating, conducting, and analyzing surveys, providing users with a seamless and secure experience from start to finish. We have partnered with SurveyJS to bring you an advanced survey creation tool directly from their platform.
        </p>
        <div className="about-buttons-container">
          <button className="secondary-button" onClick={handleCreateSurveyClick}>
            Create Survey
          </button>
          <button className="watch-video-button">
            <BsFillPlayCircleFill /> Watch Video
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default Create;

