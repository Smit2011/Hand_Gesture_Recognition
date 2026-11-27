import React from "react";
import "./Card.css";
import { RiDoubleQuotesL } from "react-icons/ri";
import UserIcon from "../../../assests/user-icon.png";

const Card = ({ title, text, tag }) => {
  return (
    <figure className="card">
      <RiDoubleQuotesL className="card-icon" aria-hidden="true" />
      <blockquote className="card-text">{text}</blockquote>
      <figcaption className="card-header">
        <img className="card-img" src={UserIcon} alt="" />
        <div className="card-data">
          <strong>{title}</strong>
          <span>{tag}</span>
        </div>
      </figcaption>
    </figure>
  );
};

export default Card;
