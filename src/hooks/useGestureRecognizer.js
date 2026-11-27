import { useEffect, useRef, useState } from "react";
import { FilesetResolver, GestureRecognizer } from "@mediapipe/tasks-vision";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";
import { HAND_CONNECTIONS } from "@mediapipe/hands";

// Same model + WASM source as the Learn (Detect) page.
const WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm";
const MODEL_URL = "/sign_language_recognizer_25-04-2023.task";

/**
 * Loads the MediaPipe gesture recognizer and, while `running`, runs it on every
 * webcam frame. Draws hand landmarks on `canvasRef` and calls
 * `onFrame({ label, score })` per frame (label is null when no hand is seen).
 */
export function useGestureRecognizer({ webcamRef, canvasRef, running, onFrame }) {
  const [recognizer, setRecognizer] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(WASM_URL);
        const instance = await GestureRecognizer.createFromOptions(vision, {
          baseOptions: { modelAssetPath: MODEL_URL },
          numHands: 1,
          runningMode: "VIDEO",
        });
        if (cancelled) return instance.close?.();
        setRecognizer(instance);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => () => recognizer?.close?.(), [recognizer]);

  useEffect(() => {
    if (!running || !recognizer) return undefined;
    let frameId;
    let lastVideoTime = -1;
    const canvasEl = canvasRef.current;

    const loop = () => {
      const video = webcamRef.current?.video;
      const canvas = canvasRef.current;

      if (video && canvas && video.readyState >= 2 && video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        const results = recognizer.recognizeForVideo(video, performance.now());

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        (results.landmarks || []).forEach((landmarks) => {
          drawConnectors(ctx, landmarks, HAND_CONNECTIONS, { color: "#00FF00", lineWidth: 4 });
          drawLandmarks(ctx, landmarks, { color: "#FF0000", lineWidth: 2 });
        });

        const top = results.gestures?.[0]?.[0];
        onFrameRef.current?.(top ? { label: top.categoryName, score: top.score } : { label: null, score: 0 });
      }
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frameId);
      canvasEl?.getContext("2d").clearRect(0, 0, canvasEl.width, canvasEl.height);
    };
  }, [running, recognizer, webcamRef, canvasRef]);

  return { status };
}
