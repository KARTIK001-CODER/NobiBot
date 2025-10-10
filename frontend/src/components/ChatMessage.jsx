// src/components/ChatMessage.jsx
import React from "react";

const dots = () => (
  <span>
    <span style={{ animation: "blink 1.2s infinite" }}>.</span>
    <span style={{ animation: "blink 1.2s infinite", animationDelay: "0.2s" }}>.</span>
    <span style={{ animation: "blink 1.2s infinite", animationDelay: "0.4s" }}>.</span>
  </span>
);

const ChatMessage = ({ message, sender, typing }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: sender === "user" ? "flex-end" : "flex-start",
        margin: "8px 0"
      }}
    >
      <div
        style={{
          background:
            sender === "user"
              ? "linear-gradient(135deg, #1f2937, #111827)"
              : "#0b0d11",
          color: sender === "user" ? "#e5e7eb" : "#cbd5e1",
          padding: "10px 14px",
          borderRadius: 14,
          border: "1px solid #1f2430",
          maxWidth: "80%",
          whiteSpace: "pre-wrap",
        }}
      >
        {typing ? (
          <span style={{ color: "#94a3b8" }}>Typing{dots()}</span>
        ) : (
          message
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
