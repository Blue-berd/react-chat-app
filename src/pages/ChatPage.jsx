import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChatPanel from "../components/ChatPanel";
import { useChat } from "../context/ChatContext";
import { contacts } from "../data/contacts";

export default function ChatPage() {
  const { contactId } = useParams();
  const { conversations, selectConversation, notice } = useChat();
  const navigate = useNavigate();
  useEffect(() => {
    if (contactId && contacts.some((person) => person.id === contactId)) {
      if (conversations.some((conversation) => conversation.id === contactId))
        selectConversation(contactId);
      else navigate("/", { replace: true });
    }
  }, [contactId, conversations, navigate, selectConversation]);
  return (
    <main className="app-shell">
      <Sidebar />
      <div className="main-column">
        <div className="topbar">
          <span>
            YOUR SPACE <b>/</b> MESSAGES
          </span>
          <div className="topbar-right">
            <span className="secure-label">
              ✦ A quieter corner of the internet
            </span>
            <button className="topbar-help" aria-label="Help">
              ?
            </button>
          </div>
        </div>
        <ChatPanel key={contactId} contactId={contactId} />
      </div>
      {notice && (
        <div role="status" className={`toast ${notice.type}`}>
          <span>{notice.type === "success" ? "✓" : "!"}</span>
          {notice.text}
        </div>
      )}
    </main>
  );
}
