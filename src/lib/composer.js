import { isLetter, wordToText } from "./signLabels";

// A composed message is a list of tokens:
//   { type: "letter", value: "A" } | { type: "word", value: "Hello" } | { type: "space" }
// Consecutive letters join into one word; words and spaces separate them.

export const addSign = (tokens, label) =>
  isLetter(label)
    ? [...tokens, { type: "letter", value: label.toUpperCase() }]
    : [...tokens, { type: "word", value: label }];

export const addSpace = (tokens) =>
  tokens.length && tokens[tokens.length - 1].type !== "space"
    ? [...tokens, { type: "space" }]
    : tokens;

export const backspace = (tokens) => tokens.slice(0, -1);

/** Tokens -> plain sentence, e.g. [Me][Name] S M I T -> "me name smit". */
export function tokensToText(tokens) {
  const words = [];
  let spelled = "";

  const flush = () => {
    if (spelled) words.push(spelled.toLowerCase());
    spelled = "";
  };

  tokens.forEach((token) => {
    if (token.type === "letter") {
      spelled += token.value;
    } else {
      flush();
      if (token.type === "word") words.push(wordToText(token.value));
    }
  });
  flush();

  return words.join(" ");
}
