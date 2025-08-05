import React from "react";
import "./Fotter.css";
import logo from "../../assets/logo.png";
function Fotter() {
  return (
    <footer>
      <div className="footer-top">
        <img src={logo} alt="logo" />
        <div className="footer-contact">
          <p>
            <i className="fas fa-map-marker-alt"></i> Lorem ipsum dolor sit
            amet,
            <br />
            consectetur adipiscing elit, sed do eiusmod tempor 454564
          </p>
          <p>
            <i className="fas fa-envelope"></i> Lorem.ipsum@fastvc.in
          </p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Press</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Risk</a>
              </li>
              <li>
                <a href="#">Investor Guidelines</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-social">
          <h4>Follow Us On</h4>
          <div className="social-icons">
            <i className="fab fa-linkedin"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-youtube"></i>
            <i className="fab fa-twitter"></i>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2025 FAST VC. All rights reserved</div>
    </footer>
  );
}

export default Fotter;
