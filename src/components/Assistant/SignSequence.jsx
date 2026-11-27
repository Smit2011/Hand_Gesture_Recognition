import React, { useEffect, useMemo, useState } from "react";
import { RiPlayLine } from "react-icons/ri";
import { textToSigns } from "../../lib/textToSign";

const STEP_MS = 900;

/** Shows typed/spoken text as a strip of sign images, with a Play walkthrough. */
const SignSequence = ({ text }) => {
  const steps = useMemo(() => textToSigns(text), [text]);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (active < 0) return undefined;
    if (active >= steps.length) {
      setActive(-1);
      return undefined;
    }
    const timer = setTimeout(() => setActive((a) => a + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, steps.length]);

  if (!steps.length) return null;
  const current = active >= 0 ? steps[active] : null;

  return (
    <div className="sign_sequence">
      {current && (
        <div className="sign_sequence-stage">
          {current.url ? (
            <img src={current.url} alt={`${current.label} sign`} />
          ) : (
            <span>{current.kind === "gap" ? "" : current.label}</span>
          )}
          <p>{current.kind === "gap" ? " " : current.label}</p>
        </div>
      )}
      <div className="sign_sequence-strip">
        {steps.map((s, i) =>
          s.kind === "gap" ? (
            <span key={s.key} className="sign_sequence-gap" />
          ) : (
            <figure key={s.key} className={i === active ? "is-active" : ""}>
              {s.url ? <img src={s.url} alt={`${s.label} sign`} loading="lazy" /> : <span>{s.label}</span>}
              <figcaption>{s.label}</figcaption>
            </figure>
          )
        )}
      </div>
      <button className="assistant_btn" onClick={() => setActive(0)} disabled={active >= 0}>
        <RiPlayLine /> {active >= 0 ? "Playing…" : "Play signs"}
      </button>
    </div>
  );
};

export default SignSequence;
