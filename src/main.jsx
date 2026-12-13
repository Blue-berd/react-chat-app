import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { ChatProvider } from "./context/ChatContext";
import ChatPage from "./pages/ChatPage";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <ChatProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/chat/ava" replace />} />
          <Route path="/chat/:contactId" element={<ChatPage />} />
        </Routes>
      </ChatProvider>
    </HashRouter>
  </React.StrictMode>,
);
