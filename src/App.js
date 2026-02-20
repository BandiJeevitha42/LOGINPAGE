import jk from 'jk';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<jk />}/>
        
      </Routes>
    </Router>
  );
}