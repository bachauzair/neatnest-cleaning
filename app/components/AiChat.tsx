"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { formatPKR } from "../lib/utils";
import { SERVICES, HOME_FAQS } from "../lib/data";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
};

export default function AiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi there! I'm the NeatNest AI assistant. I can help you find the right cleaning service, answer FAQs, or get a quote. What do you need help with today?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const generateResponse = (userText: string): string => {
    const text = userText.toLowerCase();
    
    if (text.includes("price") || text.includes("cost") || text.includes("quote")) {
      return `Our pricing depends on the size of your property and the type of clean. For example, our ${SERVICES[0].name} starts at ${formatPKR(SERVICES[0].startingPrice)}. Would you like me to guide you to our quick online quote form?`;
    }
    if (text.includes("deep clean") || text.includes("spring clean") || text.includes("heavy")) {
      return `For spaces that need extra attention, I highly recommend our "Deep Refresh" package. It includes everything in a regular clean, plus interior windows, deep scrubbing of tiles, and inside cabinets.`;
    }
    if (text.includes("where") || text.includes("location") || text.includes("area")) {
      return "We currently serve the greater Lahore area, covering DHA, Bahria Town, Gulberg, Model Town, and surrounding sectors.";
    }
    if (text.includes("human") || text.includes("contact") || text.includes("number")) {
      return "If you'd prefer to speak with our human team, you can reach us through our Contact page or call us directly. Let me know if you need the link!";
    }
    
    // Check FAQs
    for (const faq of HOME_FAQS) {
      const words = faq.question.toLowerCase().split(" ").filter(w => w.length > 4);
      if (words.some(w => text.includes(w))) {
        return faq.answer;
      }
    }

    return "That's a great question! While I'm still learning, I recommend checking our Services page for details, or filling out the Quote form for specific pricing for your home.";
  };

  const streamResponse = (content: string) => {
    const id = Date.now().toString();
    setMessages(prev => [...prev, { id, role: "assistant", content: "", isStreaming: true }]);
    
    let i = 0;
    const interval = setInterval(() => {
      setMessages(prev => prev.map(msg => {
        if (msg.id === id) {
          return { ...msg, content: content.slice(0, i + 1) };
        }
        return msg;
      }));
      i++;
      if (i === content.length) {
        clearInterval(interval);
        setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, isStreaming: false } : msg));
      }
    }, 20); // Typing speed
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      setIsTyping(false);
      const responseText = generateResponse(userMessage.content);
      streamResponse(responseText);
    }, 600 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-teal-700 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-teal-800 transition-all duration-300 transform hover:scale-105 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        aria-label="Open AI Assistant"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-6 right-6 z-50 w-full sm:w-[380px] h-[550px] max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-warm-200 transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="bg-teal-900 text-white p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-900 font-bold">
                AI
              </div>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-teal-900"></div>
            </div>
            <div>
              <h3 className="font-bold text-sm">NeatNest AI</h3>
              <p className="text-xs text-teal-200">Online & ready to help</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-teal-200 hover:text-white p-1 rounded hover:bg-teal-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-warm-50 flex flex-col gap-4">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-teal-700 text-white rounded-tr-none' 
                    : 'bg-white text-ink-800 border border-warm-200 rounded-tl-none shadow-sm'
                }`}
              >
                {msg.content}
                {msg.isStreaming && <span className="inline-block w-1.5 h-4 ml-1 bg-teal-500 animate-pulse align-middle"></span>}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-warm-200 rounded-2xl rounded-tl-none p-4 shadow-sm flex gap-1 items-center">
                <div className="w-2 h-2 bg-teal-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions (only show if not just asked something) */}
        {!isTyping && messages[messages.length - 1].role === "assistant" && !messages[messages.length - 1].isStreaming && (
           <div className="px-4 py-2 bg-warm-50 flex gap-2 overflow-x-auto no-scrollbar shrink-0 border-t border-warm-100">
             <button onClick={() => setInputValue("Get a quote")} className="text-xs bg-white border border-warm-200 px-3 py-1.5 rounded-full whitespace-nowrap hover:border-teal-500 text-ink-700">Get a quote</button>
             <button onClick={() => setInputValue("Deep cleaning details")} className="text-xs bg-white border border-warm-200 px-3 py-1.5 rounded-full whitespace-nowrap hover:border-teal-500 text-ink-700">Deep cleaning</button>
             <Link href="/ai-estimator" onClick={() => setIsOpen(false)} className="text-xs bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-full whitespace-nowrap hover:border-teal-500 text-teal-800 font-medium">Try AI Estimator 📸</Link>
           </div>
        )}

        {/* Input */}
        <div className="p-3 bg-white border-t border-warm-200 shrink-0">
          <form onSubmit={handleSend} className="flex gap-2 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-warm-50 border border-warm-200 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 pr-10"
              disabled={isTyping || messages.some(m => m.isStreaming)}
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isTyping || messages.some(m => m.isStreaming)}
              className="absolute right-1.5 top-1.5 w-8 h-8 bg-teal-700 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:bg-warm-300 hover:bg-teal-800 transition-colors"
            >
              <svg className="w-4 h-4 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
