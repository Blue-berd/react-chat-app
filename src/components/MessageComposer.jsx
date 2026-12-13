export default function MessageComposer({
  contact,
  draft,
  onChange,
  onSubmit,
}) {
  return (
    <form className="composer" onSubmit={onSubmit}>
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
        onChange={(event) => onChange(event.target.value)}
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
  );
}
