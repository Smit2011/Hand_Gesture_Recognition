import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../../assests/logo2.png";

const Footer = () => {
  const accessToken = useSelector((state) => state.auth?.accessToken);

  return (
    <footer className="signlang__footer">
      <div className="container signlang__footer-grid">
        <div className="signlang__footer-logo">
          <Link to="/" className="signlang__footer-brand">
            <img src={logo} alt="" />
            <span>Sign<span className="gradient__text">Assist</span></span>
          </Link>
          <p>
            Real-time sign language recognition and a communication assistant — running entirely in
            your browser.
          </p>
        </div>

        <nav className="signlang__footer-links" aria-label="Footer">
          <h4>Product</h4>
          <Link to="/detect">Learn</Link>
          <Link to="/assistant">Assistant</Link>
          {accessToken && <Link to="/dashboard">Dashboard</Link>}
        </nav>

        <nav className="signlang__footer-links" aria-label="Explore">
          <h4>Explore</h4>
          <a href="/#features">Features</a>
          <a href="/#whatsignlang">Sign language</a>
          <a href="/#how-it-works">How it works</a>
        </nav>
      </div>

      <div className="container signlang__footer-copyright">
        <p>
          © 2026 <span className="gradient__text">SignAssist</span> · All rights reserved.
        </p>
        <p>Built with MediaPipe · React</p>
      </div>
    </footer>
  );
};

export default Footer;
