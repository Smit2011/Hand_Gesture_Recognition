import React from "react";
import "./Working.css";
import WorkingImg from "../../assests/Working.png";

const STEPS = [
  { title: "Camera", text: "Your webcam streams video — it never leaves your device." },
  { title: "Hand tracking", text: "MediaPipe finds 21 points on your hand in every frame." },
  { title: "Recognition", text: "The trained model names the sign: a letter or a word." },
  { title: "Assistant", text: "Signs become a sentence that you can speak, search or chat with." },
];

const Working = () => {
  return (
    <section className="signlang_working section" id="how-it-works">
      <div className="container signlang_working-grid">
        <div className="signlang_working-img">
          <img src={WorkingImg} alt="Person using sign language recognition" />
        </div>

        <div className="signlang_working-content">
          <span className="eyebrow">How it works</span>
          <h2>From a hand sign to a conversation.</h2>
          <p className="text-muted">
            Show a sign to your camera and the app does the rest — instantly, and right in your browser.
          </p>

          <ol className="signlang_working-steps">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="signlang_working-num">{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Working;
