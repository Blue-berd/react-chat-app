import { useEffect, useRef, useState } from "react";
import { contacts } from "../data/contacts";
import Avatar from "./Avatar";
import { useChat } from "../context/ChatContext";

export default function ChatPanel({ contactId }) {
  const { conversations, sendMessage } = useChat();
  const contact = contacts.find((person) => person.id === contactId);
  const conversation = conversations.find((item) => item.id === contactId);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation?.messages.length, contactId]);
  if (!contact || !conversation)
    return (
      <section className="chat-empty">
        <div className="empty-art">✉</div>
        <h2>A little more connected.</h2>
        <p>Choose a conversation or start a new one to say hello.</p>
      </section>
    );
  const submit = (event) => {
    event.preventDefault();
    if (sendMessage(draft)) setDraft("");
  };
  return (
    <section className="chat-panel">
      <header className="chat-header">
        <div className="chat-person">
          <Avatar contact={contact} />
          <div>
            <h1>{contact.name}</h1>
            <p>
              <span
                className={`status-dot ${contact.online ? "is-online" : ""}`}
              />
              {contact.online ? "Online now" : "Away"}
            </p>
          </div>
        </div>
        <div className="header-actions">
          <button aria-label="Search this conversation">⌕</button>
          <button aria-label="More conversation options">···</button>
        </div>
      </header>
      <div className="messages-area">
        {conversation.messages.length === 0 ? (
          <div className="first-message">
            <span>✦</span>
            <h2>Say hello to {contact.name.split(" ")[0]}</h2>
            <p>This is the beginning of your conversation.</p>
          </div>
        ) : (
          <>
            <div className="day-divider">
              <span>TODAY</span>
            </div>
            {conversation.messages.map((message, index) => (
              <div
                className={`message-row ${message.sender === "me" ? "mine" : ""}`}
                key={message.id}
              >
                <div className="message-avatar">
                  {message.sender === "me" ? "JS" : contact.initials}
                </div>
                <div className="message-content">
                  <div className="message-meta">
                    <strong>
                      {message.sender === "me"
                        ? "You"
                        : contact.name.split(" ")[0]}
                    </strong>
                    <time>{message.time}</time>
                  </div>
                  <p className="message-bubble">{message.text}</p>
                </div>
                {index === conversation.messages.length - 1 && (
                  <span className="message-reaction">♡</span>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </>
        )}
      </div>
      <form className="composer" onSubmit={submit}>
        <div className="composer-tools">
          <button type="button" aria-label="Add attachment">
            ＋
          </button>
          <button type="button" aria-label="Add emoji">
            ☺
          </button>
        </div>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Message ${contact.name.split(" ")[0]}…`}
          aria-label="Message"
        />
        <button
          type="submit"
          className="send-button"
          disabled={!draft.trim()}
          aria-label="Send message"
        >
          ↑
        </button>
        <span className="composer-hint">
          Press <kbd>Enter</kbd> to send
        </span>
      </form>
    </section>
  );
}
