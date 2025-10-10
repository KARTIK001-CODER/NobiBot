// src/components/ChatBox.jsx
import React, { useState } from "react";

const ChatBox = ({ onSend, disabled }) => {
  const [input, setInput] = useState("");

  const send = () => {
    if (disabled) return;
    const value = input;
    setInput("");
    onSend?.(value);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        background: "#0b0d11",
        border: "1px solid #1f2430",
        borderRadius: 12,
        padding: 8,
      }}
    >
      <textarea
        rows={1}
        value={input}
        disabled={disabled}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Message NobiBot..."
        style={{
          flex: 1,
          resize: "none",
          background: "transparent",
          color: "#e5e7eb",
          border: "none",
          outline: "none",
          padding: "10px 12px",
          fontSize: 14,
        }}
      />
      <button
        onClick={send}
        disabled={disabled}
        style={{
          padding: "10px 14px",
          borderRadius: 10,
          background: disabled
            ? "#111318"
            : "linear-gradient(135deg, #7c3aed, #06b6d4)",
          border: "1px solid #2a3040",
          color: disabled ? "#6b7280" : "white",
        }}
      >
        Send
      </button>
    </div>
  );
};

export default ChatBox;
