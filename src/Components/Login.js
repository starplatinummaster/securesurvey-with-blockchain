import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BannerBackground from "../Assets/home-banner-background.png";
import LoginImg from "../Assets/login-image.png";
import Logo from '../Assets/Logo_2.png'; 

const Login = () => {
  const [username, setUsername] = useState('');
  const [role,setRole]=useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    // console.log('Stored Username:', storedUsername); // Debug
    // console.log('Stored Role:', storedRole); // Debug
    // console.log('Entered Username:', username); // Debug
    // console.log('Entered Role:', role); // Debug
    
    if(!username || !role){
      alert('Please enter a username and select a role.');
      return;
    }
    const storedUsername = localStorage.getItem('username');
    const storedRole = localStorage.getItem('role');
    
    if(storedUsername !== username || storedRole !== role){
      alert('Username or role does not match the registration.');
      return;
    }
    
    // if (localStorage.getItem('username')) {
    //   alert('You are already logged in.');
    //   return;
    // }

    const loginOptions = {
      challenge: Uint8Array.from(window.crypto.getRandomValues(new Uint8Array(32))),
      rpId: window.location.hostname,
      userVerification: 'preferred'
    };

    try {
      const credential = await navigator.credentials.get({ publicKey: loginOptions });
      console.log('Login Credential:', credential);
      localStorage.setItem('username', username); // Store username on successful login
      alert('Login successful!');
      navigate('/'); 
    } catch (error) {
      console.error('Error during login:', error);
      alert('Login failed: ' + error.message);
    }
  };

  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
        <h2 className="register-heading">
            Already have an account?  
        </h2>
      </header>
    <div className="register-page">
      <main className="register-content">
        <div className="form-container">
          <h1>LogIn/SignIn</h1>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          /> <br></br>
          <select value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="">Select Role</option>
            <option value="Surveyor">Surveyor</option>
            <option value="Participant">Participant</option>
          </select><br></br>
          <button onClick={handleLogin}>Login</button>
        </div>
        <div className="right-side-images">
          <img src={LoginImg} alt="Login Image" />
        </div>
        <div className="home-bannerImage-container">
          <img src={BannerBackground} alt="Banner Background" />
        </div>
      </main>    
    </div>
    </>
  );
};

export default Login;

