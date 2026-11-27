import React, { useState, useRef, useEffect, useCallback } from "react";
import "./Detect.css";
import { v4 as uuidv4 } from "uuid";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";
import {
  drawConnectors,
  drawLandmarks,
  // HAND_CONNECTIONS,
} from "@mediapipe/drawing_utils";

import { HAND_CONNECTIONS } from "@mediapipe/hands";

import Webcam from "react-webcam";
import { SignImageData } from "../../data/SignImageData";
import { useDispatch, useSelector } from "react-redux";
import { addSignData } from "../../redux/actions/signdataaction";
import ProgressBar from "./ProgressBar/ProgressBar";
import { enterGuest } from "../../redux/actions/authaction";
import { createSignStabilizer } from "../../lib/signStabilizer";
import { normalizeLabel } from "../../lib/signLabels";

import DisplayImg from "../../assests/displayGif.gif";

const AUTO_NEXT_DELAY_MS = 1200;

/** Tells the learner whether the sign they're showing matches the selected one. */
const MatchFeedback = ({ matched, detected, target }) => {
  if (matched) {
    return <p className="signlang_match signlang_match--ok">✓ Correct! That's "{target}".</p>;
  }
  if (!detected || normalizeLabel(detected) === "none") {
    return <p className="signlang_match">Show the "{target}" sign to the camera</p>;
  }
  if (normalizeLabel(detected) === normalizeLabel(target)) {
    return <p className="signlang_match signlang_match--hold">Good, hold it steady…</p>;
  }
  return (
    <p className="signlang_match signlang_match--miss">
      Detected "{detected}", not "{target}". Try again.
    </p>
  );
};

let startTime = "";

const Detect = () => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [webcamRunning, setWebcamRunning] = useState(false);
  const [gestureOutput, setGestureOutput] = useState("");
  const [gestureRecognizer, setGestureRecognizer] = useState(null);
  const [recognizerError, setRecognizerError] = useState("");
  const [isRecognizerLoading, setIsRecognizerLoading] = useState(true);
  const [runningMode, setRunningMode] = useState("IMAGE");
  const [progress, setProgress] = useState(0);

  const requestRef = useRef();

  const [detectedData, setDetectedData] = useState([]);

  const user = useSelector((state) => state.auth?.user);

  const { accessToken, isGuest } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const [currentImage, setCurrentImage] = useState(SignImageData[0]);

  // Match check: the selected sign counts as "correct" once held steadily.
  const [matched, setMatched] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const matcherRef = useRef(createSignStabilizer({ holdMs: 800, minScore: 0.6 }));
  const currentImageRef = useRef(currentImage);

  useEffect(() => {
    currentImageRef.current = currentImage;
    matcherRef.current.reset();
    setMatched(false);
  }, [currentImage]);

  useEffect(() => {
    if (!matched || !autoNext) return undefined;
    const timer = setTimeout(() => {
      const index = SignImageData.findIndex((s) => s.name === currentImageRef.current.name);
      setCurrentImage(SignImageData[(index + 1) % SignImageData.length]);
    }, AUTO_NEXT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [matched, autoNext]);

  const checkMatch = useCallback((label, score) => {
    const { committed } = matcherRef.current.push(label, score, performance.now());
    if (committed && normalizeLabel(committed) === normalizeLabel(currentImageRef.current.name)) {
      setMatched(true);
    }
  }, []);

  if (
    process.env.NODE_ENV === "development" ||
    process.env.NODE_ENV === "production"
  ) {
    console.log = function () {};
  }

  const predictWebcam = useCallback(() => {
    if (runningMode === "IMAGE") {
      setRunningMode("VIDEO");
      gestureRecognizer.setOptions({ runningMode: "VIDEO" });
    }

    // Skip frames until the camera is actually delivering video
    // (sending an empty frame makes MediaPipe throw "ROI width and height must be > 0").
    const video = webcamRef.current?.video;
    if (!video || video.readyState < 2 || !video.videoWidth) return;

    let nowInMs = Date.now();
    const results = gestureRecognizer.recognizeForVideo(
      webcamRef.current.video,
      nowInMs
    );

    const canvasCtx = canvasRef.current.getContext("2d");
    canvasCtx.save();
    canvasCtx.clearRect(
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height
    );

    const videoWidth = webcamRef.current.video.videoWidth;
    const videoHeight = webcamRef.current.video.videoHeight;

    // Set video width
    webcamRef.current.video.width = videoWidth;
    webcamRef.current.video.height = videoHeight;

    // Set canvas height and width
    canvasRef.current.width = videoWidth;
    canvasRef.current.height = videoHeight;

    // Draw the results on the canvas, if any.
    if (results.landmarks) {
      for (const landmarks of results.landmarks) {
        drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {
          color: "#00FF00",
          lineWidth: 5,
        });

        drawLandmarks(canvasCtx, landmarks, { color: "#FF0000", lineWidth: 2 });
      }
    }
    if (results.gestures.length > 0) {
      setDetectedData((prevData) => [
        ...prevData,
        {
          SignDetected: results.gestures[0][0].categoryName,
        },
      ]);

      setGestureOutput(results.gestures[0][0].categoryName);
      setProgress(Math.round(parseFloat(results.gestures[0][0].score) * 100));
      checkMatch(results.gestures[0][0].categoryName, results.gestures[0][0].score);
    } else {
      setGestureOutput("");
      setProgress("");
      checkMatch(null, 0);
    }

    if (webcamRunning === true) {
      requestRef.current = requestAnimationFrame(predictWebcam);
    }
  }, [webcamRunning, runningMode, gestureRecognizer, setGestureOutput, checkMatch]);

  const animate = useCallback(() => {
    requestRef.current = requestAnimationFrame(animate);
    predictWebcam();
  }, [predictWebcam]);

  const enableCam = useCallback(() => {
    if (!gestureRecognizer) {
      return;
    }

    if (webcamRunning === true) {
      setWebcamRunning(false);
      cancelAnimationFrame(requestRef.current);

      const endTime = new Date();

      const timeElapsed = (
        (endTime.getTime() - startTime.getTime()) /
        1000
      ).toFixed(2);

      // Remove empty values
      const nonEmptyData = detectedData.filter(
        (data) => data.SignDetected !== "" && data.DetectedScore !== ""
      );

      //to filter continous same signs in an array
      const resultArray = [];
      let current = nonEmptyData[0];

      for (let i = 1; i < nonEmptyData.length; i++) {
        if (nonEmptyData[i].SignDetected !== current.SignDetected) {
          resultArray.push(current);
          current = nonEmptyData[i];
        }
      }

      if (current) {
        resultArray.push(current);
      }

      //calculate count for each repeated sign
      const countMap = new Map();

      for (const item of resultArray) {
        const count = countMap.get(item.SignDetected) || 0;
        countMap.set(item.SignDetected, count + 1);
      }

      const sortedArray = Array.from(countMap.entries()).sort(
        (a, b) => b[1] - a[1]
      );

      const outputArray = sortedArray
        .slice(0, 5)
        .map(([sign, count]) => ({ SignDetected: sign, count }));

      // object to send to action creator (guests don't save to Firebase)
      if (outputArray.length > 0 && accessToken) {
        const data = {
          signsPerformed: outputArray,
          id: uuidv4(),
          username: user?.name,
          userId: user?.userId,
          createdAt: String(endTime),
          secondsSpent: Number(timeElapsed),
        };

        dispatch(addSignData(data));
      }
      setDetectedData([]);
    } else {
      setWebcamRunning(true);
      startTime = new Date();
      requestRef.current = requestAnimationFrame(animate);
    }
  }, [
    webcamRunning,
    gestureRecognizer,
    animate,
    detectedData,
    accessToken,
    user?.name,
    user?.userId,
    dispatch,
  ]);

  useEffect(() => {
    async function loadGestureRecognizer() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );
        const recognizer = await GestureRecognizer.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: "/sign_language_recognizer_25-04-2023.task",
          },
          numHands: 2,
          runningMode: "IMAGE",
        });
        setGestureRecognizer(recognizer);
      } catch (error) {
        setRecognizerError("The gesture recognizer could not be loaded.");
      } finally {
        setIsRecognizerLoading(false);
      }
    }
    loadGestureRecognizer();
  }, []);

  return (
    <>
      <div className="signlang_detect-page container">
        <header className="signlang_page-head">
          <span className="eyebrow">Learn</span>
          <h1>Practice sign language</h1>
          <p>Pick a sign, copy the reference picture, and get instant feedback from your webcam.</p>
        </header>

      <div className="signlang_detection-container">
        {accessToken || isGuest ? (
          <>
            <section className="signlang_camera-card" aria-label="Camera">
              <div className="signlang_camera">
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  // screenshotFormat="image/jpeg"
                  className="signlang_webcam"
                />

                <canvas ref={canvasRef} className="signlang_canvas" />

                <span className={`signlang_live-badge${webcamRunning ? " is-live" : ""}`}>
                  {webcamRunning ? "● Detecting" : isRecognizerLoading ? "Loading model…" : "Ready"}
                </span>
              </div>

              <div className="signlang_data-container">
                <button
                  className={`btn btn--lg ${webcamRunning ? "" : "btn--primary"}`}
                  onClick={enableCam}
                  disabled={isRecognizerLoading}
                >
                  {webcamRunning ? "Stop" : "Start"}
                </button>

                {recognizerError && <p className="signlang_error">{recognizerError}</p>}

                <div className="signlang_data">
                  <div className="signlang_detected">
                    <span>Detected</span>
                    <p className="gesture_output">{gestureOutput || "—"}</p>
                  </div>

                  {progress ? <ProgressBar progress={progress} /> : null}
                </div>

                {webcamRunning && (
                  <MatchFeedback
                    matched={matched}
                    detected={gestureOutput}
                    target={currentImage.name}
                  />
                )}

                {!accessToken && (
                  <p className="signlang_guest-note">
                    Guest mode: your practice isn't saved. Log in to track progress on the Dashboard.
                  </p>
                )}
              </div>
            </section>

            <aside className="signlang_imagelist-container" aria-label="Reference sign">
              <h2>Choose a sign</h2>

              <div className="signlang_image-div">
                <div className="signlang_selected-image">
                  <img src={currentImage.url} alt={`${currentImage.name} sign`} />
                  <h3>{currentImage.name}</h3>
                </div>

                <label className="signlang_sign-select-label" htmlFor="sign-select">
                  Select a sign to learn
                </label>
                <select
                  id="sign-select"
                  className="signlang_sign-select"
                  value={currentImage.name}
                  onChange={(event) =>
                    setCurrentImage(
                      SignImageData.find((sign) => sign.name === event.target.value)
                    )
                  }
                >
                  <optgroup label="Alphabets">
                    {SignImageData.slice(0, 25).map((sign) => (
                      <option value={sign.name} key={sign.name}>
                        {sign.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Words">
                    {SignImageData.slice(25).map((sign) => (
                      <option value={sign.name} key={sign.name}>
                        {sign.name}
                      </option>
                    ))}
                  </optgroup>
                </select>

                <label className="signlang_autonext">
                  <input
                    type="checkbox"
                    checked={autoNext}
                    onChange={(event) => setAutoNext(event.target.checked)}
                  />
                  Go to the next sign automatically when correct
                </label>
              </div>
            </aside>
          </>
        ) :
        (
          <div className="signlang_detection_notLoggedIn">
             <img src={DisplayImg} alt="Sign language demo"/>
             <div>
               <h2>Log in to save your progress</h2>
               <p>
                 We save your practice sessions so you can track your learning on the Dashboard.
                 Log in with the button at the top, or try it right away as a guest.
               </p>
               <button
                 type="button"
                 className="btn btn--primary btn--lg signlang_guest-btn"
                 onClick={() => dispatch(enterGuest())}
               >
                 Continue as Guest
               </button>
               <small>Guest practice works fully but isn't saved.</small>
             </div>
          </div>
        )}
      </div>
      </div>
    </>
  );
};

export default Detect;
