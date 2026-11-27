// Rule-based assistant: matches a sentence against ordered intent rules.
// No ML — each rule is a regex plus a response builder. First match wins.

const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

const YES = /^(yes|ok|okay|please|yes please|sure)$/;
const NO = /^(no|not ok|cancel|stop)$/;

const searchReply = (query) => ({
  intent: "SEARCH",
  reply: `Here's what I found for "${query}".`,
  action: { type: "search", query },
});

const RULES = [
  {
    intent: "HELP",
    pattern: /\b(not ok|help|hurt|sick|emergency|sos|pain)\b/,
    respond: () => ({
      reply: "I'm showing emergency options. Call 112 if it is urgent.",
      action: { type: "help" },
      speakText: "I need help, please.",
    }),
  },
  {
    intent: "SEARCH",
    pattern: /^(?:please\s+)?(?:tell me(?: about)?|search(?: for)?|what is|who is|find|learn about)\s+(.+)$/,
    respond: (m) => searchReply(m[1].trim()),
  },
  {
    intent: "SEARCH_HINT",
    pattern: /^(?:tell|tell me|search|find)$/,
    respond: () => ({ reply: "What should I search for? Spell the word after “Tell me”." }),
  },
  {
    intent: "PLACE",
    pattern: /^where(?: is)?\s+(.+)$/,
    respond: (m) => ({
      reply: `Let's find "${m[1].trim()}" on the map.`,
      action: { type: "maps", query: m[1].trim() },
    }),
  },
  {
    intent: "DEAF",
    pattern: /\bdeaf\b/,
    respond: () => ({
      reply: "I've shown a message for the person you're talking to.",
      action: { type: "card", text: "I am Deaf. Please type your message below, or speak slowly." },
      speakText: "I am deaf. Please type your message, or speak slowly.",
    }),
  },
  {
    intent: "INTRO",
    pattern: /\bname\s+(?:is\s+)?([a-z]+)/,
    respond: (m) => ({ reply: `Hi ${capitalize(m[1])}, nice to meet you! 👋` }),
  },
  {
    intent: "THANKS",
    pattern: /\bthank you\b/,
    respond: () => ({ reply: "You're welcome! 😊" }),
  },
  {
    intent: "BYE",
    pattern: /\bbye\b/,
    respond: () => ({ reply: "Goodbye! Take care. 👋" }),
  },
  {
    intent: "LOVE",
    pattern: /\bi love you\b/,
    respond: () => ({ reply: "Love you too! ❤️" }),
  },
  {
    intent: "LEARN",
    pattern: /^learn$/,
    respond: () => ({
      reply: "Want to practise? Open the Learn page to try each sign.",
      action: { type: "link", to: "/detect", label: "Go to Learn" },
    }),
  },
  {
    intent: "GREETING",
    pattern: /\b(hello|hi|hey|meet)\b/,
    respond: () => ({ reply: "Hello! How can I help you? Try “Tell me” + a word you spell." }),
  },
];

/**
 * @param {string} text     sentence from the composer (any case)
 * @param {object|null} pending  question the bot asked last turn, e.g. { type: "confirmSearch", query }
 * @returns {{ intent, reply, action?, speakText?, pending }}
 */
export function interpret(text, pending = null) {
  const sentence = (text || "").toLowerCase().replace(/[^\w\s']/g, " ").replace(/\s+/g, " ").trim();

  if (!sentence) {
    return { intent: "EMPTY", reply: "I didn't get anything. Try signing again.", pending };
  }

  if (pending?.type === "confirmSearch") {
    if (YES.test(sentence)) return { ...searchReply(pending.query), pending: null };
    if (NO.test(sentence)) return { intent: "CANCEL", reply: "Okay, I won't search.", pending: null };
  }

  for (const rule of RULES) {
    const match = sentence.match(rule.pattern);
    if (match) return { intent: rule.intent, pending: null, ...rule.respond(match) };
  }

  if (YES.test(sentence) || NO.test(sentence)) {
    return { intent: "ACK", reply: "Got it! 👍", pending: null };
  }

  if (sentence.split(" ").length <= 3) {
    return {
      intent: "CONFIRM_SEARCH",
      reply: `Do you want me to search for "${sentence}"? Sign Yes or No.`,
      pending: { type: "confirmSearch", query: sentence },
    };
  }

  return {
    intent: "UNKNOWN",
    reply: "Sorry, I didn't understand. Try “Tell me” + a word, or “Hello”.",
    pending: null,
  };
}
