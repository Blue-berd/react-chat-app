import Avatar from "./Avatar";

export default function ChatHeader({ contact }) {
  return (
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
  );
}
