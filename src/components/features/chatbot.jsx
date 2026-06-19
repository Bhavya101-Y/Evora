import React, { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyDko7TDvZcKsH6Da02pqKyElEpZ92RZ-3w"; // ⚠️ Replace with your Gemini key for local testing only
const genAI = new GoogleGenerativeAI(API_KEY);

function Chatbot() {
  const [chat, setChat] = useState(null);
  const [chatHistory, setChatHistory] = useState([
    {
      role: "model",
      text: "🌿 Hi there! I'm **Evora**, your environmental companion 🌎. I specialize in nature, climate change, sustainability, and eco-living. Let's make the Earth greener together! 💚",
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // Initialize chat
  useEffect(() => {
    if (!API_KEY) {
      setError("⚠️ Missing Gemini API key. Please add it in Chatbot.jsx");
      return;
    }

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      // Start chat session with a system prompt
      const session = model.startChat({
        history: [
          {
            role: "user",
            parts: [
              {
                text: `You are Evora — an environmental expert assistant for an eco-learning platform.
Only answer questions about:
- environment
- sustainability
- renewable energy
- climate change
- plants and trees
- wildlife
- pollution control
- eco-friendly living
If the question is unrelated (like about celebrities, tech, or politics), politely say:
"I'm designed to discuss environment, sustainability, and green living topics only 🌱."`,
              },
            ],
          },
        ],
      });
      setChat(session);
    } catch (e) {
      console.error(e);
      setError("Error initializing Gemini. Check your API key or network.");
    }
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!userInput.trim() || !chat) return;

    const userMsg = { role: "user", text: userInput };
    setChatHistory((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      // Add a contextual prefix to reinforce environmental focus
      const prompt = `You are Evora, an environmental specialist.
Answer briefly and clearly in a friendly tone.
If topic is off-environment, respond politely as instructed.
User: ${userInput}`;

      const result = await chat.sendMessage(prompt);
      const response = result.response;
      const modelMsg = { role: "model", text: response.text() };

      setChatHistory((prev) => [...prev, modelMsg]);
    } catch (e) {
      console.error(e);
      setError("⚠️ Failed to get a response. Try again later.");
    } finally {
      setUserInput("");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center font-sans">
      <div className="w-full max-w-2xl h-[85vh] flex flex-col bg-[#0b0b0b] border border-[#00ff99]/30 rounded-2xl shadow-[0_0_20px_#00ff99] p-4">
        {/* Header */}
        <div className="text-center py-3 border-b border-[#00ff99]/20 text-[#00ff99] text-2xl font-semibold tracking-wide">
          🌿 Evora — Eco Assistant
          <p className="text-sm text-gray-400 mt-1">
            Ask me about sustainability, plants, or green solutions 🌍
          </p>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
          {chatHistory.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#00ff99]/20 border border-[#00ff99]/40 text-[#00ff99]"
                    : "bg-[#111] border border-gray-700 text-gray-200"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-center text-gray-400 italic">Thinking...</div>
          )}
          {error && (
            <div className="text-center text-red-500 text-sm">{error}</div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={sendMessage}
          className="flex items-center gap-3 border-t border-[#00ff99]/20 pt-3"
        >
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ask Evora about environment, plants, or sustainability..."
            className="flex-1 bg-transparent border border-[#00ff99]/40 rounded-full px-4 py-2 text-sm focus:outline-none text-white placeholder-gray-500"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-[#00ff99] text-black rounded-full hover:bg-[#00cc77] transition font-semibold"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chatbot;
