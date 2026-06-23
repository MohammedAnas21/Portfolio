import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, ArrowUpRight, Cpu, UserCheck, ShieldAlert } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  fallback?: boolean;
}

const CHAT_SUGGESTIONS = [
  "Does he have experience with LangGraph?",
  "Tell me about his Multi-Agent Research Assistant.",
  "Which enterprise roles and relocation options does Anas consider?",
  "What is his email & phone contact info?"
];

export default function ConsultingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      sender: "bot",
      text: `Hello, I'm the AI Recruiter Assistant representing Mohammed Anas. As an AI Engineer specializing in Generative AI, RAG architectures, and Autonomous Agent Systems, I can detail his professional codebase history, architectural compromises, and business outcomes.\n\nWhat business challenge or role requirements can I discuss with you?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Math.random().toString(36).substring(7),
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      // Package conversation log history alongside the latest text token to simulate stateful chats
      const historyList = messages
        .filter(m => m.id !== "initial")
        .slice(-6) // Keep history memory lightweight (last 6 frames)
        .map(m => ({
          sender: m.sender,
          text: m.text
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: historyList
        })
      });

      if (!response.ok) {
        throw new Error("Local framework proxy server returned an error.");
      }

      const data = await response.json();
      
      const botMsg: Message = {
        id: Math.random().toString(36).substring(7),
        sender: "bot",
        text: data.text || "I was unable to synchronize details from my contextual database.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        fallback: !!data.fallback
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("AI Assistant API synchronization failed:", error);
      
      // Fallback response for offline environments
      const failBotMsg: Message = {
        id: Math.random().toString(36).substring(7),
        sender: "bot",
        text: `[Offline Fallback Mode Enabled]\n\nMohammed Anas is an expert AI Engineer in Karnataka, India.\n\n- **Primary Email**: ${PROFILE.email}\n- **Direct Line**: ${PROFILE.phone}\n- **Expertise**: Agentic Workflows (LangGraph/LangChain), FastAPI, High-scale RAG (Vector Stores), and MLOps (Docker).\n\nPlease send him an email directly to set up a private call!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        fallback: true
      };
      setMessages((prev) => [...prev, failBotMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-full bg-slate-900 text-white shadow-xl hover:bg-slate-800 transition-all duration-300 flex items-center gap-2 border border-slate-700"
        id="chatbot-trigger"
      >
        <MessageSquare className="w-4 h-4 text-emerald-400 animate-pulse" />
        <span className="text-xs font-mono font-medium tracking-tight">Consult VM Assistant</span>
      </button>

      {/* Slide Drawer UI */}
      {isOpen && (
        <div 
          className="fixed bottom-24 right-6 w-full max-w-md h-[550px] bg-white rounded-lg border border-slate-200 shadow-2xl z-50 flex flex-col overflow-hidden animate-fade-in"
          id="chatbot-panel"
        >
          {/* Panel Header */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <h3 className="text-xs font-mono font-bold tracking-wider leading-none">M. ANAS virtual assistant</h3>
                <span className="text-[10px] text-slate-400 font-mono">Running gemini-3.5-flash server</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation History Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div 
                  className={`max-w-[85%] p-3.5 rounded text-xs leading-relaxed font-sans ${
                    msg.sender === "user" 
                      ? "bg-slate-900 text-white" 
                      : "bg-white text-slate-800 border border-slate-200 shadow-sm whitespace-pre-line"
                  }`}
                >
                  {msg.sender === "bot" && msg.fallback && (
                    <div className="mb-2 pb-1.5 border-b border-slate-100 flex items-center gap-1.5 text-[10px] font-mono text-amber-600 font-bold">
                      <ShieldAlert className="w-3.5 h-3.5" /> SYSTEM BACKEND RESILIENCE MODE
                    </div>
                  )}
                  {msg.text}
                </div>
                <span className="text-[9px] font-mono text-slate-400 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="p-3 rounded bg-white border border-slate-200 shadow-sm text-xs text-slate-500 font-mono flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-slate-400 animate-spin" /> Reasoning over dataset...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions area on initial or empty messages list */}
          <div className="px-4 py-2 border-t border-slate-100 bg-white">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block mb-1.5">
              Suggested topics
            </span>
            <div className="flex flex-wrap gap-1">
              {CHAT_SUGGESTIONS.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sug)}
                  disabled={isLoading}
                  className="text-[10px] font-sans font-medium text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-400 rounded-full px-2.5 py-1 bg-slate-50 transition-all text-left"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form Footer */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-slate-200 bg-white flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Query Anas's codebase, experience metrics..."
              disabled={isLoading}
              className="flex-1 px-3 py-2 border border-slate-200 rounded text-xs font-sans focus:outline-none focus:border-slate-900"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="p-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white rounded transition-all shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
