// Shared helpers for the gesture model's labels.
// The model emits letters (A–Y), 16 word labels and "none".

const WORD_TEXT = {
  hello: "hello",
  bye: "bye",
  meet: "meet",
  thankyou: "thank you",
  yes: "yes",
  no: "no",
  deaf: "deaf",
  tell: "tell",
  please: "please",
  me: "me",
  iloveyou: "I love you",
  learn: "learn",
  pen: "pen",
  name: "name",
  ok: "ok",
  notok: "not ok",
};

/** Case-insensitive key used to compare model labels with sign names ("Thankyou" vs "ThankYou"). */
export const normalizeLabel = (label = "") => label.toLowerCase().replace(/\s+/g, "");

export const isNoneLabel = (label) => !label || normalizeLabel(label) === "none";

export const isLetter = (label) => /^[a-z]$/i.test(label || "");

/** Human-readable text for a word label, e.g. "NotOk" -> "not ok". */
export const wordToText = (label) => WORD_TEXT[normalizeLabel(label)] || label.toLowerCase();

/** Phrase -> word label, used when turning typed text back into signs. */
export const PHRASE_TO_LABEL = Object.fromEntries(
  Object.entries(WORD_TEXT).map(([key, text]) => [text.toLowerCase(), key])
);
