import React from "react";
import "./Feature.css";

/** Card with an optional icon or step number. Used by the home page sections. */
const Feature = ({ title, text, icon: Icon, step }) => {
  return (
    <article className="signlang__feature">
      <div className="signlang__feature-badge" aria-hidden="true">
        {Icon ? <Icon /> : step ? String(step).padStart(2, "0") : null}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
};

export default Feature;
