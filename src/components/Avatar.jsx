export default function Avatar({ contact, size = "normal" }) {
  return (
    <span
      className={`avatar avatar-${size}`}
      style={{ "--avatar-color": contact.color }}
      aria-label={contact.name}
    >
      {contact.initials}
      {contact.online && <i className="online-dot" />}
    </span>
  );
}
