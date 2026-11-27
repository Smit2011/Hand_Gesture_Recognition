import React from "react";
import "./WhatComp.css";
import { Feature } from "../../components";
import { WhatfeatureData } from "../../data/FeaturesData";

const WhatComp = () => {
  return (
    <section className="signlang__whatsignlang section" id="whatsignlang">
      <div className="container signlang__whatsignlang-grid">
        <div className="signlang__whatsignlang-intro">
          <span className="eyebrow">What is sign language?</span>
          <h2>A visual language for millions of people.</h2>
          <p>
            Sign language uses hand shapes, facial expressions and body movement to communicate. It
            is an official language in many countries and is used every day by people who are deaf
            or hard of hearing — and by everyone who wants to talk with them.
          </p>
        </div>

        <div className="signlang__whatsignlang-steps">
          {WhatfeatureData.map((data, i) => (
            <Feature title={data.title} text={data.text} step={i + 1} key={data.title} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatComp;
