import { useState } from "react";

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi 👋 I’m Iron Lady’s AI Learning Guide. Tell me about your career goals."
    }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const updated = [...messages, { role: "user", content: input }];
    setMessages(updated);
    setInput("");

    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: updated }),
    });

    const data = await res.json();
    setMessages([...updated, { role: "assistant", content: data.reply }]);
  };

  return (
    <div className="chatbox">
      {messages.map((m, i) => (
        <div key={i} className={`msg ${m.role}`}>
          {m.content}
        </div>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatBot;
