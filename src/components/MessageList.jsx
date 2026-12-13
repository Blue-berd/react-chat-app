export default function MessageList({ contact, messages, bottomRef }) {
  if (!messages.length) {
    return (
      <div className="messages-area">
        <div className="first-message">
          <span>✦</span>
          <h2>Say hello to {contact.name.split(" ")[0]}</h2>
          <p>This is the beginning of your conversation.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="messages-area">
      <div className="day-divider">
        <span>TODAY</span>
      </div>
      {messages.map((message, index) => (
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
                {message.sender === "me" ? "You" : contact.name.split(" ")[0]}
              </strong>
              <time>{message.time}</time>
            </div>
            <p className="message-bubble">{message.text}</p>
          </div>
          {index === messages.length - 1 && (
            <span className="message-reaction">♡</span>
          )}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
