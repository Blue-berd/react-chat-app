import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { contacts, initialConversations } from "../data/contacts";

const ChatContext = createContext(null);
const STORAGE_KEY = "goodtalk-chat-state-v1";
const initialState = {
  conversations: initialConversations,
  selectedId: initialConversations[0]?.id ?? null,
};

export function ChatProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialState;
    } catch {
      return initialState;
    }
  });
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(null), 2800);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  const startConversation = (contactId) => {
    if (!contacts.some((contact) => contact.id === contactId)) {
      setNotice({ type: "error", text: "That contact could not be found." });
      return;
    }
    setState((current) => {
      const exists = current.conversations.some(
        (conversation) => conversation.id === contactId,
      );
      return {
        selectedId: contactId,
        conversations: exists
          ? current.conversations
          : [...current.conversations, { id: contactId, messages: [] }],
      };
    });
    setNotice({ type: "success", text: "Conversation opened." });
  };
  const selectConversation = (contactId) =>
    setState((current) =>
      current.selectedId === contactId
        ? current
        : { ...current, selectedId: contactId },
    );
  const sendMessage = (text) => {
    const message = text.trim();
    if (!message) {
      setNotice({ type: "error", text: "Write a message before sending." });
      return false;
    }
    const time = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());
    setState((current) => ({
      ...current,
      conversations: current.conversations.map((conversation) =>
        conversation.id === current.selectedId
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                { id: Date.now(), text: message, sender: "me", time },
              ],
            }
          : conversation,
      ),
    }));
    setNotice({ type: "success", text: "Message sent." });
    return true;
  };
  const value = useMemo(
    () => ({
      ...state,
      notice,
      setNotice,
      startConversation,
      selectConversation,
      sendMessage,
    }),
    [state, notice],
  );
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
export const useChat = () => useContext(ChatContext);
