import { useState } from "react";
import { baserul } from "../components/helper/Helper";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    console.log("Send button clicked"); // 🔍 DEBUG

    if (!message.trim()) return;

    try {
      const res = await fetch(`${baserul}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      const data = await res.json();
      console.log("AI response:", data); // 🔍 DEBUG

      setChat((prev) => [
        ...prev,
        { sender: "user", text: message },
        { sender: "bot", text: data.reply }
      ]);

      setMessage("");
    } catch (error) {
      console.error("Chat fetch error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-4">
        <h2 className="text-xl font-bold text-center mb-3">
          🤖 Mental Health AI Chatbot
        </h2>

        <div className="h-64 overflow-y-auto border p-2 rounded mb-3">
          {chat.map((msg, index) => (
            <p key={index}>
              <b>{msg.sender === "user" ? "You" : "AI"}:</b> {msg.text}
            </p>
          ))}
        </div>

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your feeling..."
          className="w-full border p-2 rounded mb-2"
        />

        {/* ❗ IMPORTANT: type="button" */}
        <button
          type="button"
          onClick={sendMessage}
          className="w-full bg-indigo-600 text-white py-2 rounded"
        >
          Send
        </button>
      </div>
     
    </div>
  );
}

export default Chatbot;