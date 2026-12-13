import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { contacts } from "../data/contacts";
import Avatar from "./Avatar";
import ContactsModal from "./ContactsModal";
import { useChat } from "../context/ChatContext";

export default function Sidebar() {
  const { conversations, selectConversation, selectedId } = useChat();
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const rows = useMemo(
    () =>
      conversations
        .map((conversation) => ({
          conversation,
          contact: contacts.find((person) => person.id === conversation.id),
        }))
        .filter(
          ({ contact }) =>
            contact && contact.name.toLowerCase().includes(query.toLowerCase()),
        ),
    [conversations, query],
  );
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">g</span>
        <span>
          goodtalk<span className="brand-period">.</span>
        </span>
        <span className="brand-badge">MESSAGES</span>
      </div>
      <div className="workspace-label">
        <span className="workspace-avatar">J</span>
        <span>
          <strong>Jay’s workspace</strong>
          <small>Personal space</small>
        </span>
        <span className="chevron">⌄</span>
      </div>
      <div className="side-section-heading">
        <span>MESSAGES</span>
        <button
          className="tiny-add"
          onClick={() => setShowModal(true)}
          aria-label="Create conversation"
        >
          +
        </button>
      </div>
      <label className="search-box side-search">
        <span>⌕</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search conversations"
        />
      </label>
      <div className="conversation-list">
        {rows.map(({ conversation, contact }) => {
          const last = conversation.messages.at(-1);
          return (
            <NavLink
              to={`/chat/${contact.id}`}
              key={contact.id}
              className={({ isActive }) =>
                `conversation-link ${isActive || selectedId === contact.id ? "active" : ""}`
              }
              onClick={() => selectConversation(contact.id)}
            >
              <Avatar contact={contact} />
              <span className="conversation-copy">
                <strong>{contact.name}</strong>
                <small>{last?.text || "Start a conversation"}</small>
              </span>
              {contact.online && <span className="list-online" />}
            </NavLink>
          );
        })}
        {!rows.length && (
          <p className="no-conversations">
            {query
              ? "No matching conversations."
              : "Your conversations will appear here."}
          </p>
        )}
      </div>
      <div className="sidebar-spacer" />
      <button className="new-chat-button" onClick={() => setShowModal(true)}>
        <span>＋</span> New conversation
      </button>
      <div className="profile-card">
        <span className="profile-avatar">JS</span>
        <span>
          <strong>Jay Sardar</strong>
          <small>Available</small>
        </span>
        <button aria-label="Profile options" className="profile-more">
          ···
        </button>
      </div>
      {showModal && <ContactsModal onClose={() => setShowModal(false)} />}
    </aside>
  );
}
