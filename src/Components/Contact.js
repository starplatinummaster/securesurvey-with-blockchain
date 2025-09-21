import React, {useState} from "react";
import Logo from '../Assets/Logo_2.png'; 

const Contact = () => {
  const [email,setEmail]=useState("");

  const handleSubmit=(event)=>{
    event.preventDefault();
    if(email){
      window.location.href='mailto:surveysupport@gmail.com?subject=Customer';
    }
    else{
      alert("Please fill in valid mailID");
    }
  };
  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
      </header>
    <div className="contact-page-wrapper">
      <h1 className="primary-heading">Have Question In Mind?</h1>
      <h1 className="primary-heading">Let Us Help You</h1>
      <div className="contact-form-container">
        <input 
        type="email" 
        placeholder="yourmail@gmail.com" 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="email-input"
        required
        />
        <button 
          className="secondary-button"
          onClick={handleSubmit}
          >Submit
        </button>
      </div>
    </div>
    </>
  );
};

export default Contact;
