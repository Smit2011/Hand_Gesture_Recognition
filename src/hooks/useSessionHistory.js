import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "sla-conversation";

const load = () => {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

/**
 * Conversation history kept in sessionStorage: survives a refresh,
 * cleared when the tab is closed. Each message: { id, from, text, time, ...extra }.
 */
export function useSessionHistory() {
  const [messages, setMessages] = useState(load);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      /* storage full or blocked — keep in memory only */
    }
  }, [messages]);

  const addMessage = useCallback((message) => {
    const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, time: Date.now(), ...message };
    setMessages((prev) => [...prev, entry]);
    return entry.id;
  }, []);

  const updateMessage = useCallback((id, patch) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }, []);

  const clear = useCallback(() => setMessages([]), []);

  return { messages, addMessage, updateMessage, clear };
}

const SPEAKER = { user: "You", other: "Other person", bot: "Assistant" };

export const historyToText = (messages) =>
  messages
    .map((m) => `[${new Date(m.time).toLocaleTimeString()}] ${SPEAKER[m.from] || m.from}: ${m.text}`)
    .join("\n");
