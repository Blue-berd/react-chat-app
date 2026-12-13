import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { contacts } from "../data/contacts";
import Avatar from "./Avatar";
import { useChat } from "../context/ChatContext";

export default function ContactsModal({ onClose }) {
  const { startConversation } = useChat();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const results = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">GOOD CONNECTIONS</span>
            <h2 id="modal-title">New conversation</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <label className="search-box modal-search">
          <span>⌕</span>
          <input
            ref={inputRef}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search your contacts"
          />
        </label>
        <div className="contact-results">
          {results.length ? (
            results.map((contact) => (
              <button
                className="contact-choice"
                key={contact.id}
                onClick={() => {
                  startConversation(contact.id);
                  navigate(`/chat/${contact.id}`);
                  onClose();
                }}
              >
                <Avatar contact={contact} />
                <span className="contact-choice-copy">
                  <strong>{contact.name}</strong>
                  <small>{contact.email}</small>
                </span>
                <span className="choice-arrow">↗</span>
              </button>
            ))
          ) : (
            <div className="empty-search">No contacts match “{search}”.</div>
          )}
        </div>
        <p className="modal-footnote">
          Choose a contact to open or start a conversation.
        </p>
      </section>
    </div>
  );
}
