import React from 'react'
import Navbar from "./Navbar";
import Home from "./Home";
import Menu from "./Menu";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const Body = () => {
  return (
    <>

      <Navbar />
      <div className="top-section">
        <Home />
        {/* <Menu /> */}
      </div>
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default Body;
