import React, { useEffect, useRef, useState } from "react";
import { RiDeleteBinLine, RiDownload2Line, RiFileCopyLine, RiMicLine, RiSendPlane2Line } from "react-icons/ri";
import { historyToText } from "../../hooks/useSessionHistory";
import { canListen, listenOnce } from "../../lib/speech";
import ChatMessage from "./ChatMessage";

/** Right panel: conversation history + input for the hearing person. */
const ChatPanel = ({ messages, onOtherSend, onClear, speakAloud, setSpeakAloud, notify }) => {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onOtherSend(text.trim());
    setText("");
  };

  const listen = async () => {
    setListening(true);
    try {
      setText(await listenOnce());
    } catch (err) {
      notify("error", err.message);
    } finally {
      setListening(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(historyToText(messages));
      notify("success", "Conversation copied");
    } catch {
      notify("error", "Copy failed");
    }
  };

  const download = () => {
    const blob = new Blob([historyToText(messages)], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: "conversation.txt" });
    a.click();
    URL.revokeObjectURL(url);
  };

  const empty = messages.length === 0;

  return (
    <section className="assistant_panel assistant_chat" aria-label="Conversation">
      <div className="assistant_panel-head">
        <h2>Conversation</h2>
        <div className="assistant_toolbar">
          <label className="assistant_toggle">
            <input type="checkbox" checked={speakAloud} onChange={(e) => setSpeakAloud(e.target.checked)} />
            Speak my messages
          </label>
          <button className="assistant_icon-btn" onClick={copy} disabled={empty} title="Copy" aria-label="Copy conversation">
            <RiFileCopyLine />
          </button>
          <button className="assistant_icon-btn" onClick={download} disabled={empty} title="Download" aria-label="Download conversation">
            <RiDownload2Line />
          </button>
          <button className="assistant_icon-btn" onClick={onClear} disabled={empty} title="Clear" aria-label="Clear conversation">
            <RiDeleteBinLine />
          </button>
        </div>
      </div>

      <ul className="chat_list" ref={listRef}>
        {empty ? (
          <li className="chat_empty">
            <p>Start by signing or typing on the left.</p>
            <p className="assistant_muted">
              Try: <b>Hello</b> · <b>Me Name</b> + spell your name · <b>Tell Me</b> + spell a word · <b>Deaf</b> · <b>Not Ok</b>
            </p>
          </li>
        ) : (
          messages.map((m) => <ChatMessage key={m.id} message={m} />)
        )}
      </ul>

      <form className="assistant_input" onSubmit={submit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={listening ? "Listening…" : "Other person: type or speak to show it in signs"}
          aria-label="Message from the other person"
        />
        <button
          type="button"
          className="assistant_icon-btn"
          onClick={listen}
          disabled={!canListen() || listening}
          title={canListen() ? "Speak" : "Speech input isn't supported in this browser (try Chrome or Edge)"}
          aria-label="Speak"
        >
          <RiMicLine />
        </button>
        <button className="assistant_btn assistant_btn--primary" type="submit" disabled={!text.trim()}>
          <RiSendPlane2Line /> Show in signs
        </button>
      </form>
    </section>
  );
};

export default ChatPanel;
