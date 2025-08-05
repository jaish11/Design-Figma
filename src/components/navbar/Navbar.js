import React from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/");
  };
  return (
    <nav className="navbar">
      <img src={logo} alt="Logo" className="logo" />
      <ul className="menu">
        <li className="item">
          <a onClick={handleHomeClick}>Home</a>
        </li>
        <li className="item">
          <a href="#">Investor</a>
        </li>
        <li className="item">
          <a href="#">Company</a>
        </li>
        <li className="item">
          <a href="#">Event</a>
        </li>
        <li className="item">
          <a href="#">About us</a>
        </li>
        <li className="item">
          <a href="#">Contact us</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
