import React from "react";
import BannerBackground from "../Assets/home-banner-background.png";
import BannerImage from "../Assets/home-banner-image.png";
import Navbar from "./Navbar";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import Logo from '../Assets/Logo_2.png'; 

const Home = () => {
  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
        <h1 className="tagline">Secure Answers, Trusted Insights</h1>
    </header>
    <div className="home-container">
      <Navbar />
      <div className="home-banner-container">
        <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="Banner Background" />
        </div>
        <div className="home-text-section">
          <h2 className="primary-heading">
            Transforming Surveys: Secure, Seamless, Insightful
          </h2>
          <p className="primary-text">
            Welcome to our platform, where surveys are no longer a hassle but an
            opportunity to gain valuable insights. With our user-friendly interface and robust security measures, creating and conducting surveys has never been easier. Join us today and unlock the power of data-driven decision-making.
          </p>
          <Link to="/about">
            <button 
              className="secondary-button">
              Get Started <FiArrowRight />{" "}
            </button>
          </Link>
        </div>
        <div className="home-image-section">
          <img src={BannerImage} alt="Banner Image" />
        </div>
      </div>

    </div>
    </>
  );
}

export default Home;
