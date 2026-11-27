import { SignImageData } from "../data/SignImageData";
import { normalizeLabel, PHRASE_TO_LABEL } from "./signLabels";

const IMAGE_BY_KEY = Object.fromEntries(
  SignImageData.map((sign) => [normalizeLabel(sign.name), sign])
);

// Longest phrases first so "thank you" wins over "thank".
const PHRASES = Object.keys(PHRASE_TO_LABEL).sort((a, b) => b.split(" ").length - a.split(" ").length);

/** The known phrase that starts at words[start], if any. */
const phraseAt = (words, start) =>
  PHRASES.find((p) => p.split(" ").every((part, j) => words[start + j] === part));

/**
 * Typed text -> list of sign steps.
 * Known words map to their word sign; everything else is fingerspelled.
 * Each step: { key, label, url|null, kind: "word"|"letter"|"gap" }
 */
export function textToSigns(text) {
  const words = (text || "").toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean);
  const steps = [];
  let i = 0;

  const push = (step) => steps.push({ ...step, key: `${steps.length}-${step.label}` });

  while (i < words.length) {
    const phrase = phraseAt(words, i);

    if (phrase) {
      const sign = IMAGE_BY_KEY[PHRASE_TO_LABEL[phrase]];
      push({ label: sign?.name || phrase, url: sign?.url || null, kind: "word" });
      i += phrase.split(" ").length;
    } else {
      [...words[i]].forEach((ch) => {
        const sign = IMAGE_BY_KEY[ch];
        push({ label: ch.toUpperCase(), url: sign?.url || null, kind: "letter" });
      });
      i += 1;
    }

    if (i < words.length) push({ label: "␣", url: null, kind: "gap" });
  }
  return steps;
}
