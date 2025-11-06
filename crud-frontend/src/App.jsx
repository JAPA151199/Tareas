import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PersonManager from "./components/PersonManager";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PersonManager />} />
        <Route path="/create" element={<PersonManager />} />
        <Route path="/edit/:id" element={<PersonManager />} />
      </Routes>
    </Router>
  );
}

export default App;