import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';
import About from "./components/About";



function App() {
  return (
    
<>
  <Navbar />
  <Home />
  <About />
  <Services />
  <Portfolio/>
  <Contact/>
  ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,, 
</>
  );
}

export default App;
