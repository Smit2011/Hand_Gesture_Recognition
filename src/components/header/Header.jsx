import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { RiArrowRightLine } from "react-icons/ri";
import SignHand from "../../assests/SignHand.png";

const STATS = [
  { value: "41", label: "signs recognised" },
  { value: "100%", label: "runs in your browser" },
  { value: "0", label: "sign-ups needed" },
];

const Header = () => {
  return (
    <section className="signlang__header" id="home">
      <div className="container signlang__header-grid">
        <div className="signlang__header-content fade-up">
          <span className="eyebrow">● Real-time ASL recognition</span>
          <h1>
            Talk, learn and search <span className="gradient__text">using sign language.</span>
          </h1>
          <p>
            SignAssist recognises sign language letters and common words straight from your webcam, turns
            them into sentences, and helps you communicate — with a built-in assistant, search and
            text-to-sign for the people around you.
          </p>

          <div className="signlang__header-actions">
            <Link to="/assistant" className="btn btn--primary btn--lg">
              Open Assistant <RiArrowRightLine />
            </Link>
            <Link to="/detect" className="btn btn--lg">
              Start learning
            </Link>
          </div>

          <dl className="signlang__header-stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="signlang__header-image fade-up">
          <div className="signlang__header-frame">
            <img src={SignHand} alt="Hand making a sign" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
