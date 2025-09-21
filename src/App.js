import React from 'react';
import './index.css';
import Home from "./Components/Home";
import About from "./Components/About";
import Work from "./Components/Work";
import SurveyList from './Components/TopSurveyList';
import Upcoming from './Components/UpcomingSurveyList';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Register from './Components/Register';
import Login from './Components/Login';
import Profile from './Components/Profile';
import Terms from './Components/Terms';
import SignOut from './Components/Signout';
import Analytics from './Components/Insights';


import Responses from './Components/responses';
import SurveyInsights from './Components/analytics';
// Import SurveyJS Components
import {SurveyListWidget} from './Components/createsurvey/SurveyListWidget';
import {SurveyCreatorWidget} from './Components/createsurvey/SurveyCreatorWidget'; 

//Import TopSurveys
import Survey1 from './Components/surveys/Survey1'; 
import Survey2 from './Components/surveys/Survey2'; 
import Survey3 from './Components/surveys/Survey3'; 
import Survey4 from './Components/surveys/Survey4'; 
import Survey5 from './Components/surveys/Survey5'; 
import Survey6 from './Components/surveys/Survey6'; 

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/topsurveylist" element={<SurveyList />} />
          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/listwidget" element={<SurveyListWidget/>} />
          <Route path="/editsurvey/:id" element={<SurveyCreatorWidget />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/terms-and-conditions" element={<Terms />} />
          <Route path="/signout" element={<SignOut />} />
          <Route path="/analytics" element={<Analytics />} />
          
          <Route path="/insights/:surveyId" element={<SurveyInsights />} />
          <Route path="/responses/:surveyId" element={<Responses />} />
          <Route path="/Survey1" element={<Survey1/>} />
          <Route path="/Survey2" element={<Survey2/>} />
          <Route path="/Survey3" element={<Survey3/>} />
          <Route path="/Survey4" element={<Survey4/>} />
          <Route path="/Survey5" element={<Survey5/>} />
          <Route path="/Survey6" element={<Survey6/>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
