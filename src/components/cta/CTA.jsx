import React from "react";
import "./CTA.css";
import { Link } from "react-router-dom";
import { RiArrowRightLine } from "react-icons/ri";

const CTA = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="signlang_cta">
          <div className="signlang_cta-content">
            <h2>Get started and try the model</h2>
            <p>No installation, no sign-up — just allow your camera and start signing.</p>
          </div>

          <div className="signlang_cta-button">
            <Link to="/detect" className="btn btn--primary btn--lg">
              Try Now <RiArrowRightLine />
            </Link>
            <Link to="/assistant" className="btn btn--lg">
              Open Assistant
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
