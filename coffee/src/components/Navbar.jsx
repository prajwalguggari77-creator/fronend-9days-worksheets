import React from 'react'
import { Link } from 'react-router-dom';
const Navbar = () => {


  return (
    <nav className="navbar">
      <div className="logo" style={{display:"flex"}}><h1>☕</h1> <h1>The Roasters Coffee Day</h1></div>
      <ul className="nav-links">
        <Link to="/Home" style={{color:"white",fontSize:"25px"}}><li>Home</li></Link>
        <Link to="/Menu" style={{color:"white",fontSize:"25px"}}><li>Menu</li></Link>
        <Link to="/Contact"style={{color:"white",fontSize:"25px"}}><li>Contact us</li></Link>

      </ul>
    </nav>
  );
}

export default Navbar;


