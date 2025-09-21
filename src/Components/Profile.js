import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BannerBackground from "../Assets/home-banner-background.png";
import AboutBackground from "../Assets/about-background.png";
import SignOut from './Signout';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import ArticleIcon from '@mui/icons-material/Article';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import Logo from '../Assets/Logo_2.png'; 

const Profile = () => {
  const navigate = useNavigate();

  const [showSignOut, setShowSignOut] = useState(false);

 

  const handleSignOut = () => {
      setShowSignOut(true);
  };

  const handleTerms = () => {
    navigate('/terms-and-conditions');
  };

  const handleLogin=()=>{
    navigate('/login');
  }
  
  const handleRegister=()=>{
    navigate('/register');
  }

  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
    <h2 className="register-heading">
            Welcome to your Profile! 
        </h2>
      </header>
    <div className="profile-container">
      <div className="profile-header">
        <br></br>
        <br></br>
        <h1>Welcome to your profile management!</h1>
      </div>
      <div className="home-bannerImage-container">
        <img src={BannerBackground} alt="Banner Background" />
      </div>
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="About Background" />
      </div>
     
      <div className="profile-actions">
        <br></br>
        <button onClick={handleRegister}> <PersonAddIcon />   Register </button>
        <button onClick={handleLogin}><VpnKeyIcon />    Login/SignIn </button>
        <button onClick={handleTerms}><ArticleIcon />    Terms and Conditions </button>
        <button onClick={handleSignOut}><ExitToAppIcon />    Sign Out </button>
      </div>
      {showSignOut && <SignOut />}
    </div>
    </>
  );
};

export default Profile;
