import React from 'react'
import Navbar from './components/Navbar';
import Home from "./components/Home"
import Menu  from "./components/Menu"
import About from './components/About';
import Contact from './components/Contact';
import Footer from "./components/Footer"

import "./App.css";
import { Routes, Route } from 'react-router-dom';
const App = () => {
  return (
    <div>

    <Navbar />
    <Routes>
      <Route path="/Home" element={<Home />} />
      <Route path="/Menu"  element={<Menu />} /> 
      <Route path="/Contact"  element={<Contact />} />
    </Routes>


    <About />
    
      <Footer /> 
      
    </div>
  );
}

export default App;


