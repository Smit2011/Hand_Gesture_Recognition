import React from "react";
import { Link } from "react-router-dom";
import { RiExternalLinkLine, RiVolumeUpLine } from "react-icons/ri";
import { searchLinks } from "../../lib/search";
import { speak } from "../../lib/speech";
import SignSequence from "./SignSequence";

const SPEAKER = { user: "You", other: "Other person", bot: "Assistant" };

const ExternalLinks = ({ query }) => {
  const links = searchLinks(query);
  return (
    <div className="chat_links">
      <a href={links.google} target="_blank" rel="noreferrer">
        Google <RiExternalLinkLine />
      </a>
      <a href={links.maps} target="_blank" rel="noreferrer">
        Maps <RiExternalLinkLine />
      </a>
    </div>
  );
};

const SearchCard = ({ action }) => (
  <div className="chat_card">
    {action.status === "loading" && <p className="assistant_muted">Searching Wikipedia…</p>}
    {action.status === "done" && action.result && (
      <div className="chat_wiki">
        {action.result.thumbnail && <img src={action.result.thumbnail} alt="" />}
        <div>
          <h4>{action.result.title}</h4>
          <p>{action.result.extract}</p>
          <a href={action.result.url} target="_blank" rel="noreferrer">
            Read on Wikipedia <RiExternalLinkLine />
          </a>
        </div>
      </div>
    )}
    {action.status === "done" && !action.result && <p className="assistant_muted">No Wikipedia summary found.</p>}
    {action.status === "error" && <p className="assistant_muted">Search failed — check your internet connection.</p>}
    <ExternalLinks query={action.query} />
  </div>
);

const ActionCard = ({ action }) => {
  switch (action.type) {
    case "search":
      return <SearchCard action={action} />;
    case "maps":
      return (
        <div className="chat_card">
          <ExternalLinks query={action.query} />
        </div>
      );
    case "help":
      return (
        <div className="chat_card chat_card--alert">
          <p className="chat_big">I need help, please.</p>
          <div className="chat_links">
            <a href="tel:112">Call 112 (Emergency)</a>
            <button className="assistant_btn" onClick={() => speak("I need help, please.")}>
              <RiVolumeUpLine /> Say it again
            </button>
          </div>
        </div>
      );
    case "card":
      return (
        <div className="chat_card chat_card--notice">
          <p className="chat_big">{action.text}</p>
          <button className="assistant_btn" onClick={() => speak(action.text)}>
            <RiVolumeUpLine /> Say it again
          </button>
        </div>
      );
    case "link":
      return (
        <div className="chat_card">
          <Link className="assistant_btn assistant_btn--primary" to={action.to}>
            {action.label}
          </Link>
        </div>
      );
    default:
      return null;
  }
};

const ChatMessage = ({ message }) => (
  <li className={`chat_msg chat_msg--${message.from}`}>
    <div className="chat_meta">
      <span>{SPEAKER[message.from]}</span>
      <time>{new Date(message.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
    </div>
    <div className="chat_bubble">
      <p>{message.text}</p>
      {message.from !== "bot" && (
        <button className="chat_speak" onClick={() => speak(message.text)} title="Speak aloud" aria-label="Speak aloud">
          <RiVolumeUpLine />
        </button>
      )}
    </div>
    {message.from === "other" && <SignSequence text={message.text} />}
    {message.action && <ActionCard action={message.action} />}
  </li>
);

export default ChatMessage;
