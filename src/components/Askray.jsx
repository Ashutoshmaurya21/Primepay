import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function AskPrimePay() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm PrimePay AI Assistant. How can I help you today?" },
  ]);

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const newMsg = { from: "user", text: input };
    setMessages([...messages, newMsg]);

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Thanks for asking! I'm still learning. A real AI backend will answer here.",
        },
      ]);
    }, 600);

    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-xl transition"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-6 right-6 w-80 bg-white rounded-xl shadow-xl border border-orange-300 overflow-hidden">
          {/* Header */}
          <div className="bg-orange-500 text-white px-4 py-3 flex justify-between items-center">
            <span className="font-semibold">Ask PrimePay</span>
            <X size={20} className="cursor-pointer" onClick={() => setOpen(false)} />
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 rounded-lg max-w-[80%] ${
                  msg.from === "user"
                    ? "bg-orange-100 ml-auto text-right"
                    : "bg-gray-100 mr-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t flex items-center gap-2">
            <input
              className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              onClick={sendMessage}
              className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
