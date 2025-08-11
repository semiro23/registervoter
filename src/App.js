import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import RegisterChoice from './components/RegisterChoice';
import CandidateRegistration from './components/CandidateRegistration';
import Dashboard from './components/Dashboard';
import VoterRegistration from './components/VoterRegistration';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegisterChoice />} />
          <Route path="/register/voter" element={<VoterRegistration />} />
          <Route path="/register/candidate" element={<CandidateRegistration />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
