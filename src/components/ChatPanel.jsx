import { useEffect, useRef, useState } from "react";
import { contacts } from "../data/contacts";
import { useChat } from "../context/ChatContext";
import ChatEmptyState from "./ChatEmptyState";
import ChatHeader from "./ChatHeader";
import MessageComposer from "./MessageComposer";
import MessageList from "./MessageList";

export default function ChatPanel({ contactId }) {
  const { conversations, sendMessage } = useChat();
  const contact = contacts.find((person) => person.id === contactId);
  const conversation = conversations.find((item) => item.id === contactId);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation?.messages.length, contactId]);
  if (!contact || !conversation) return <ChatEmptyState />;
  const submit = (event) => {
    event.preventDefault();
    if (sendMessage(draft)) setDraft("");
  };
  return (
    <section className="chat-panel">
      <ChatHeader contact={contact} />
      <MessageList
        contact={contact}
        messages={conversation.messages}
        bottomRef={bottomRef}
      />
      <MessageComposer
        contact={contact}
        draft={draft}
        onChange={setDraft}
        onSubmit={submit}
      />
    </section>
  );
}
