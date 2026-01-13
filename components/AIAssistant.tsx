
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { INITIAL_CHAT_HISTORY } from '../constants';
import { GoogleGenAI } from "@google/genai";

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_HISTORY);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Handle sending message using Gemini API
  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputValue;
    setInputValue('');
    setIsTyping(true);

    try {
      // Initialize the Google GenAI client right before the call to ensure updated key usage
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Create a chat session with the current history mapped to Gemini's expected role names
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        history: messages.map(m => ({
          role: m.sender === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: 'You are Butter AI, a helpful HR and payroll assistant for the Butter platform. You provide accurate information about global hiring, tax rules, and employment laws. Keep your responses concise and professional.',
        },
      });

      // Send the user's message to Gemini
      const response = await chat.sendMessage({ message: currentInput });
      
      const aiMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: 'ai',
        text: response.text || "I'm sorry, I couldn't process that request.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      const errorMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: 'ai',
        text: "I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
        {/* Trigger Button - Using Accent Yellow for High Visibility */}
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center justify-center hover:scale-105 active:scale-95 ${
                isOpen ? 'bg-slate-800 rotate-90' : 'bg-accent-400 hover:bg-accent-500'
            }`}
        >
            {isOpen ? <X color="white" size={24} /> : <MessageSquare color={isOpen ? 'white' : '#1e293b'} size={24} fill={isOpen ? 'none' : 'currentColor'} className="text-slate-900" />}
        </button>

        {/* Chat Window */}
        <div className={`fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col transition-all duration-300 origin-bottom-right z-40 ${
            isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
        }`} style={{ height: '500px' }}>
            
            {/* Header */}
            <div className="p-4 border-b border-gray-100 bg-slate-900 rounded-t-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent-400 flex items-center justify-center">
                    <Sparkles size={16} className="text-slate-900" />
                </div>
                <div>
                    <h3 className="text-white font-bold text-sm">Butter AI Assistant</h3>
                    <p className="text-slate-400 text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        Online
                    </p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                            msg.sender === 'user' 
                            ? 'bg-slate-800 text-white rounded-tr-none' 
                            : 'bg-white border border-gray-200 text-slate-700 rounded-tl-none shadow-sm'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex justify-start">
                         <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-100 bg-white rounded-b-2xl">
                <div className="flex items-center gap-2">
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Ask about payroll, contracts..." 
                        className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    />
                    <button 
                        onClick={handleSend}
                        className="p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors disabled:opacity-50"
                        disabled={!inputValue.trim() || isTyping}
                    >
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    </>
  );
};
