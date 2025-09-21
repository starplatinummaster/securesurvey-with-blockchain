import React, { useState } from 'react';
import BannerBackground from "../Assets/home-banner-background.png";
import RegisterImg from "../Assets/register-image.png";
import Logo from '../Assets/Logo_2.png';

// Global variables
let fido_id = ''; // Global variable to store the encoded username ID
let token = ''; // Global variable to store the generated token

const Register = () => {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');

  const isAlphabetOnly = (username) => {
    const regex = /^[A-Za-z][A-Za-z0-9]*$/;
    return regex.test(username);
  };

  const handleRegister = async () => {
    if (!username || !role) {
      alert('Please enter a username and select a role.');
      return;
    }

    // Accept username formed with only alphabets
    if (!isAlphabetOnly(username)) {
      alert('Invalid Username');
      return;
    }

    if (localStorage.getItem('username')) {
      alert('You are already logged in.');
      return;
    }

    // Generate the user ID and store it in fido_id
    const userId = new TextEncoder().encode(username);
    fido_id = btoa(String.fromCharCode(...userId)); // Convert Uint8Array to Base64 for storage
    console.log('FIDO ID (Base64):', fido_id);

    const registrationOptions = {
      challenge: Uint8Array.from(window.crypto.getRandomValues(new Uint8Array(32))),
      rp: { name: 'Example Corp', id: window.location.hostname },
      user: {
        id: userId,
        name: username,
        displayName: `${username} - ${role}`,
      },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }],
    };

    try {
      const credential = await navigator.credentials.create({ publicKey: registrationOptions });
      console.log('Registration Credential:', credential);

      // Store user info in localStorage
      localStorage.setItem('username', username);
      localStorage.setItem('role', role);

      alert('Registration successful!');

      // Automatically send the POST request after registration
      await sendPostRequest();
      window.location.href = '/profile';
    } catch (error) {
      console.error('Error during registration:', error);
      alert('Registration failed: ' + error.message);
    }
  };

  const sendPostRequest = async () => {
    // Retrieve the username from local storage
    const storedUsername = localStorage.getItem('username');
    if (!storedUsername) {
      alert('Username not found in local storage');
      return;
    }

    // Endpoint URL
    const endpoint = 'http://localhost:8090/fdb/whitefield/water-crisis/pw/generate';

    // Prepare the request payload
    const requestBody = {
      password: fido_id,
      user: storedUsername,
    };

    try {
      // Send the POST request
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      // Check if the response is successful
      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      // Parse the response as JSON
      const responseData = await response.json();
      token = responseData;
      // alert(token);

    } catch (error) {
      console.error('Error during POST request:', error);
      alert('Failed to generate token: ' + error.message);
    }
  };

  return (
    <>
      <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
        <h2 className="register-heading">
          New to our survey platform?
        </h2>
      </header>
      <div className="register-page">
        <main className="register-content">
          <div className="form-container">
            <h1>Register</h1>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            /> <br />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">Select Role</option>
              <option value="Surveyor">Surveyor</option>
              <option value="Participant">Participant</option>
            </select> <br />
            <button onClick={handleRegister}>Register</button>
          </div>
          <div className="right-side-images">
            <img src={RegisterImg} alt="Register Image" />
          </div>
          <div className="home-bannerImage-container">
            <img src={BannerBackground} alt="Banner Background" />
          </div>
        </main>
      </div>
    </>
  );
};

export function getToken() {
  return token;
}

export default Register; 