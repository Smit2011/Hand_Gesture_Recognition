// Thin wrappers over the browser Web Speech API (no backend, no keys).

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

export function speak(text) {
  if (!canSpeak() || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

const Recognition =
  typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

export const canListen = () => Boolean(Recognition);

/** Listens once and resolves with the transcript. Rejects on error / no speech. */
export function listenOnce(lang = "en-IN") {
  return new Promise((resolve, reject) => {
    if (!Recognition) return reject(new Error("Speech recognition is not supported in this browser."));
    const rec = new Recognition();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => resolve(e.results[0][0].transcript);
    rec.onerror = (e) => reject(new Error(e.error === "not-allowed" ? "Microphone access was blocked." : `Speech error: ${e.error}`));
    rec.onnomatch = () => reject(new Error("Didn't catch that, please try again."));
    rec.start();
  });
}
