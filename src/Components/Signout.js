import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../Assets/Logo_2.png'; 

const SignOut = () => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if the user is logged in based on local storage or any other method you're using
    if (localStorage.getItem('username')) {
      setIsSignedIn(true);
    }
  }, []);

  const handleSignOut = () => {
    
    // Logic to sign out the user
    localStorage.removeItem('username'); // Clear username from local storage
    setIsSignedIn(false);
    alert('You have been signed out successfully.');
    navigate ('/'); // Redirect to home or login page
  };

  return (
    <div className="signout-container">

      {isSignedIn ? (
        <>
          <h2>Sign Out</h2>
          <p>You are currently signed in. Do you want to sign out?</p>
          <button onClick={handleSignOut}>Sign Out</button>
        </>
      ) : (
        <p>Please log in to sign out.</p>
      )}
    </div>
  );
};

export default SignOut;
