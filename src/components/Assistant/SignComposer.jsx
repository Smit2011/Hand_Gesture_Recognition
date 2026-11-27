import React, { useCallback, useMemo, useRef, useState } from "react";
import Webcam from "react-webcam";
import { RiDeleteBack2Line, RiDeleteBinLine, RiSendPlane2Line, RiSpace, RiVolumeUpLine } from "react-icons/ri";
import { useGestureRecognizer } from "../../hooks/useGestureRecognizer";
import { createSignStabilizer } from "../../lib/signStabilizer";
import { addSign, addSpace, backspace, tokensToText } from "../../lib/composer";
import { isLetter, wordToText } from "../../lib/signLabels";
import { speak } from "../../lib/speech";

const IDLE = { label: null, progress: 0 };

/** Left panel: webcam -> stable signs -> editable sentence -> Send. */
const SignComposer = ({ onSend }) => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const stabilizer = useMemo(() => createSignStabilizer(), []);

  const [running, setRunning] = useState(false);
  const [live, setLive] = useState(IDLE);
  const [tokens, setTokens] = useState([]);
  const [typed, setTyped] = useState("");

  const handleFrame = useCallback(
    ({ label, score }) => {
      const res = stabilizer.push(label, score, performance.now());
      if (res.committed) setTokens((t) => addSign(t, res.committed));
      // Only re-render when the visible state actually changes.
      const progress = Math.round(res.progress * 10) / 10;
      setLive((prev) => (prev.label === res.label && prev.progress === progress ? prev : { label: res.label, progress }));
    },
    [stabilizer]
  );

  const { status } = useGestureRecognizer({ webcamRef, canvasRef, running, onFrame: handleFrame });

  const toggleCamera = () => {
    stabilizer.reset();
    setLive(IDLE);
    setRunning((r) => !r);
  };

  const sentence = tokensToText(tokens);

  const send = () => {
    if (!sentence) return;
    onSend(sentence);
    setTokens([]);
  };

  const sendTyped = (e) => {
    e.preventDefault();
    if (!typed.trim()) return;
    onSend(typed.trim());
    setTyped("");
  };

  return (
    <section className="assistant_panel assistant_composer" aria-label="Sign composer">
      <div className="assistant_panel-head">
        <h2>Sign</h2>
        <span className={`assistant_status assistant_status--${status}`}>
          {status === "loading" ? "Loading model…" : status === "error" ? "Model failed to load" : "Model ready"}
        </span>
      </div>

      <div className="assistant_camera">
        {running ? (
          <>
            <Webcam audio={false} ref={webcamRef} className="assistant_video" mirrored={false} />
            <canvas ref={canvasRef} className="assistant_canvas" />
            <div className="assistant_live">
              <span>{live.label ? (isLetter(live.label) ? live.label : wordToText(live.label)) : "Show a sign…"}</span>
              <div className="assistant_hold" aria-hidden="true">
                <div style={{ width: `${live.progress * 100}%` }} />
              </div>
            </div>
          </>
        ) : (
          <div className="assistant_camera-off">
            <p>Camera is off</p>
            <small>Hold each sign steady for a moment to add it. Lower your hand to repeat a letter.</small>
          </div>
        )}
      </div>

      <button className="assistant_btn assistant_btn--primary" onClick={toggleCamera} disabled={status !== "ready"}>
        {running ? "Stop camera" : "Start camera"}
      </button>

      <div className="assistant_tokens" aria-live="polite">
        {tokens.length === 0 ? (
          <span className="assistant_muted">Your signed message appears here</span>
        ) : (
          tokens.map((t, i) =>
            t.type === "space" ? (
              <span key={i} className="assistant_token assistant_token--space">␣</span>
            ) : (
              <span key={i} className={`assistant_token assistant_token--${t.type}`}>
                {t.type === "word" ? wordToText(t.value) : t.value}
              </span>
            )
          )
        )}
      </div>
      {sentence && <p className="assistant_sentence">“{sentence}”</p>}

      <div className="assistant_actions">
        <button className="assistant_btn" onClick={() => setTokens(addSpace)} disabled={!tokens.length} title="Space">
          <RiSpace /> Space
        </button>
        <button className="assistant_btn" onClick={() => setTokens(backspace)} disabled={!tokens.length} title="Delete last">
          <RiDeleteBack2Line /> Undo
        </button>
        <button className="assistant_btn" onClick={() => setTokens([])} disabled={!tokens.length} title="Clear">
          <RiDeleteBinLine /> Clear
        </button>
        <button className="assistant_btn" onClick={() => speak(sentence)} disabled={!sentence} title="Speak aloud">
          <RiVolumeUpLine /> Speak
        </button>
        <button className="assistant_btn assistant_btn--primary" onClick={send} disabled={!sentence}>
          <RiSendPlane2Line /> Send
        </button>
      </div>

      <form className="assistant_input" onSubmit={sendTyped}>
        <input
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="…or type your message"
          aria-label="Type your message"
        />
        <button className="assistant_btn assistant_btn--primary" type="submit" disabled={!typed.trim()}>
          <RiSendPlane2Line />
        </button>
      </form>
    </section>
  );
};

export default SignComposer;
