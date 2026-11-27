import React, { useCallback, useState } from "react";
import "./Assistant.css";
import { useSessionHistory } from "../../hooks/useSessionHistory";
import { interpret } from "../../lib/interpreter";
import { searchWikipedia } from "../../lib/search";
import { speak } from "../../lib/speech";
import SignComposer from "./SignComposer";
import ChatPanel from "./ChatPanel";

/**
 * Communication assistant: sign (or type) -> rule-based interpreter ->
 * reply / search / help card; the other person's text is shown as signs.
 */
const Assistant = ({ notifyMsg }) => {
  const { messages, addMessage, updateMessage, clear } = useSessionHistory();
  const [pending, setPending] = useState(null);
  const [speakAloud, setSpeakAloud] = useState(true);

  const runSearch = useCallback(
    async (messageId, action) => {
      try {
        const result = await searchWikipedia(action.query);
        updateMessage(messageId, { action: { ...action, status: "done", result } });
      } catch {
        updateMessage(messageId, { action: { ...action, status: "error" } });
      }
    },
    [updateMessage]
  );

  const handleUserSend = useCallback(
    (text) => {
      addMessage({ from: "user", text });
      const result = interpret(text, pending);
      setPending(result.pending || null);

      if (speakAloud || result.speakText) speak(result.speakText || text);

      const action = result.action?.type === "search" ? { ...result.action, status: "loading" } : result.action;
      const botId = addMessage({ from: "bot", text: result.reply, intent: result.intent, action });
      if (action?.type === "search") runSearch(botId, action);
    },
    [addMessage, pending, speakAloud, runSearch]
  );

  const handleOtherSend = useCallback((text) => addMessage({ from: "other", text }), [addMessage]);

  const handleClear = () => {
    clear();
    setPending(null);
  };

  return (
    <div className="assistant container">
      <header className="signlang_page-head assistant_header">
        <span className="eyebrow">Assistant</span>
        <h1>Sign Assistant</h1>
        <p>
          Sign or type a message — the assistant replies, searches or shows help. The other person
          can type or speak back, and their reply is shown as signs.
        </p>
      </header>
      <div className="assistant_grid">
        <SignComposer onSend={handleUserSend} />
        <ChatPanel
          messages={messages}
          onOtherSend={handleOtherSend}
          onClear={handleClear}
          speakAloud={speakAloud}
          setSpeakAloud={setSpeakAloud}
          notify={notifyMsg}
        />
      </div>
    </div>
  );
};

export default Assistant;
