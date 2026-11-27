import React from "react";
import "./NotFound.css";
import { Link } from "react-router-dom";
import NotFoundImg from "../../assests/404.svg";

const NotFound = () => {
  return (
    <main className="signlang_notfound-container">
      <div className="signlang_notfound-img">
        <img src={NotFoundImg} alt="" />
      </div>

      <div className="signlang_notfound-data">
        <span className="eyebrow">Error 404</span>
        <h1>This page doesn't exist.</h1>
        <p>The link may be broken or the page may have moved.</p>
        <Link to="/" className="btn btn--primary btn--lg">
          Go back home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
