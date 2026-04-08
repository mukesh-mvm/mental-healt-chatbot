import { useState } from "react";
import { baserul } from "./helper/Helper";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setChat(prev => [...prev, { sender: "user", text: message }]);

    const res = await fetch(`${baserul}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    setChat(prev => [...prev, { sender: "bot", text: data.reply }]);
    setMessage("");
  };

  return (
    <div className="bg-white w-full max-w-md p-4 rounded-xl shadow">
      <h2 className="text-center flex item-center justify-center font-bold mb-3">🤖 AI Chat</h2>

      <div className="h-60 overflow-y-auto border p-2 mb-2">
        {chat.map((c, i) => (
          <p key={i}><b>{c.sender}:</b> {c.text}</p>
        ))}
      </div>

      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Type here..."
        className="w-full border p-2 mb-2 rounded"
      />

      <button
        type="button"
        onClick={sendMessage}
        className="w-full bg-indigo-600 text-white py-2 rounded"
      >
        Send
      </button>
    </div>
  );
}

export default ChatBox;
