import React from "react";
import "./Features.css";
import { featuresData } from "../../data/FeaturesData";
import Feature from "./feature/Feature";

const Features = () => {
  return (
    <section className="signlang_features section" id="features">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Features</span>
          <h2>
            Everything you need to <span className="gradient__text">communicate in sign</span>
          </h2>
          <p>Recognition, conversation, search and learning — in one simple web app.</p>
        </div>

        <div className="signlang_features-grid">
          {featuresData.map((data) => (
            <Feature title={data.title} text={data.text} icon={data.icon} key={data.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
