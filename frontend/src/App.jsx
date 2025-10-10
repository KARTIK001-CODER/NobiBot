// src/App.jsx
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import ChatBox from "./components/ChatBox";
import ChatMessage from "./components/ChatMessage";

const App = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  const handleSend = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { message: trimmed, sender: "user" }]);
    setIsLoading(true);

    try {
      const res = await axios.post("/api/chat", { message: trimmed });
      const reply = res?.data?.reply || "Sorry, I couldn't generate a reply.";
      setMessages((prev) => [...prev, { message: reply, sender: "bot" }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { message: "Error: Could not get response from NobiBot.", sender: "bot" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0b0b0f",
        color: "#e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 800,
          background: "#0f1115",
          border: "1px solid #1f2430",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          height: "80vh",
        }}
      >
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #1f2430",
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "linear-gradient(180deg, rgba(18,18,24,0.9), rgba(15,17,21,0.9))",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background:
                "radial-gradient(circle at 30% 30%, #7c3aed, transparent 60%), radial-gradient(circle at 70% 70%, #06b6d4, transparent 60%), #111317",
              border: "1px solid #262b36",
            }}
          />
          <div>
            <div style={{ fontWeight: 600, letterSpacing: 0.3 }}>NobiBot</div>
            <div style={{ fontSize: 12, color: "#94a3b8" }}>AI Assistant • Gemini</div>
          </div>
        </div>

        <div
          ref={scrollRef}
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
          }}
        >
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} message={msg.message} sender={msg.sender} />
          ))}
          {isLoading && (
            <ChatMessage message={"Typing"} sender="bot" typing />
          )}
        </div>

        <div style={{ borderTop: "1px solid #1f2430", padding: 12 }}>
          <ChatBox onSend={handleSend} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default App;
