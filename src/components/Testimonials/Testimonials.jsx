import React from "react";
import "./Testimonials.css";
import { userFeedback } from "../../data/FeedbackData";
import Card from "./Card/Card";

const Testimonials = () => {
  return (
    <section className="signlang_testimonials-container section">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Feedback</span>
          <h2>What users and domain experts say</h2>
        </div>

        <div className="signlang_card-container">
          {userFeedback.map((data) => (
            <Card title={data.title} text={data.text} tag={data.tag} key={data.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
