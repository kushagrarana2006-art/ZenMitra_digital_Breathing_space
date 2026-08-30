import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Bot, User, RefreshCw, Wind, Heart, Shield, Check, Volume2 } from 'lucide-react';

const INITIAL_MESSAGES = [
  {
    id: '1',
    sender: 'bot',
    text: "Namaste. I am Mitra, your digital wellness companion. How are you feeling right now? Whether you need to vent, reframe anxious thoughts, or practice a calming exercise, I am here for you.",
    timestamp: 'Just now'
  }
];

const PROMPT_SUGGESTIONS = [
  "I'm feeling overwhelmed by tasks and deadlines.",
  "Can you guide me through the 5-4-3-2-1 grounding technique?",
  "I can't fall asleep because my mind is racing.",
  "Help me reframe a self-critical thought."
];

export default function AISupportPage({ onNavigate, onPlayTrack }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAIResponse = (userText) => {
    const textLower = userText.toLowerCase();

    if (textLower.includes('5-4-3-2-1') || textLower.includes('grounding') || textLower.includes('panic')) {
      return `Let's anchor your senses right now with the 5-4-3-2-1 technique:\n\n👁️ Look around: Name **5 things** you can see (e.g. a lamp, the wall texture, your hands).\n🖐️ Touch: Notice **4 things** you can feel (your feet on the floor, fabric of your clothes).\n👂 Listen: Notice **3 sounds** (distant traffic, a fan, your own breath).\n👃 Smell: Notice **2 scents** in the air.\n👅 Taste: Notice **1 taste** in your mouth.\n\nTake a slow breath in... and release. How does your body feel now?`;
    }

    if (textLower.includes('sleep') || textLower.includes('insomnia') || textLower.includes('bed')) {
      return `Sleep difficulties often stem from our mind attempting to solve tomorrow's problems tonight.\n\n1. Let's do a 'Brain Dump': Write down the 2 most urgent thoughts on paper.\n2. Relax your jaw, drop your shoulders away from your ears, and soften your eyes.\n3. I recommend putting on our **Deep Sleep 432Hz Soundscape** in the Music tab with a 30-minute timer.\n\nWould you like to try a 4-7-8 breathing rhythm together?`;
    }

    if (textLower.includes('reframe') || textLower.includes('failure') || textLower.includes('not good enough') || textLower.includes('impostor')) {
      return `Thank you for sharing that with me. Self-critical thoughts feel so convincing, but thoughts are not facts—they are just mental weather.\n\nLet's test this thought:\n• If your closest friend came to you with this exact thought, what gentle words would you tell them?\n• What is one small piece of evidence showing you have handled difficult things before?\n\nYou are learning and evolving every single day.`;
    }

    if (textLower.includes('anxious') || textLower.includes('stress') || textLower.includes('deadline') || textLower.includes('overwhelm')) {
      return `It is completely natural to feel stress when responsibilities stack up. The nervous system is trying to protect you.\n\nLet's break this moment down:\n1. What is the single smallest 2-minute step you can take right now?\n2. Everything else can wait for the next 10 minutes.\n3. Take one slow belly breath: Inhale for 4 seconds, hold for 4, exhale for 6.\n\nYou do not have to carry everything all at once.`;
    }

    return `I hear you, and your feelings are completely valid. Taking a moment to express how you feel is a brave and healthy step.\n\nRemember that you have a safe space here. Would you like to:\n• Do a quick guided breathing exercise together?\n• Listen to some soothing Raga Yaman music?\n• Or just continue talking through what's on your mind?`;
  };

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg = {
      id: String(Date.now()),
      sender: 'user',
      text: text.trim(),
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateAIResponse(text);
      const botMsg = {
        id: String(Date.now() + 1),
        sender: 'bot',
        text: reply,
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handleClearChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-5xl mx-auto w-full space-y-6 flex flex-col h-[calc(100vh-100px)]">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-surface-container-lowest rounded-3xl p-4 sm:p-5 shadow-ambient border border-surface-container flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary-container/20 text-primary flex items-center justify-center relative">
            <Sparkles size={24} />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary-container rounded-full border-2 border-white" />
          </div>
          <div>
            <h2 className="font-headline-md text-lg sm:text-xl font-bold text-on-surface flex items-center gap-2">
              Mitra AI Wellness Guide
            </h2>
            <p className="text-xs text-primary font-medium">
              Private, empathetic, non-judgmental support 24/7
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (window.chatbaseCenterStage) {
                window.chatbaseCenterStage('open');
              } else {
                alert('Chatbase Center Stage is initializing. Please check the center stage input on your screen.');
              }
            }}
            className="py-2.5 px-4 rounded-2xl bg-primary text-white font-bold text-xs shadow-ambient hover:bg-primary-container hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
            title="Open Chatbase Full Center Stage Modal"
          >
            <Sparkles size={14} />
            <span>Open Center Stage</span>
          </button>
          <button
            onClick={handleClearChat}
            className="p-2.5 rounded-2xl text-on-surface-variant hover:text-primary hover:bg-surface-container text-xs font-semibold flex items-center gap-1 transition-all"
            title="Reset Conversation"
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Messages Feed Area */}
      <div className="flex-grow bg-surface-container-lowest rounded-3xl p-4 sm:p-6 shadow-ambient border border-surface-container overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${isBot ? 'items-start' : 'items-start flex-row-reverse'}`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  isBot
                    ? 'bg-primary-container text-white shadow-sm'
                    : 'bg-secondary-container text-on-secondary-container'
                }`}
              >
                {isBot ? <Sparkles size={16} /> : <User size={16} />}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-3xl text-sm leading-relaxed whitespace-pre-line ${
                  isBot
                    ? 'bg-[#F0FAF4] text-on-surface border border-primary/10 rounded-tl-sm'
                    : 'bg-primary text-white rounded-tr-sm shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3 items-center text-xs text-on-surface-variant italic">
            <div className="w-8 h-8 rounded-2xl bg-primary-container/20 text-primary flex items-center justify-center">
              <Sparkles size={14} className="animate-spin" />
            </div>
            <div className="bg-[#F0FAF4] px-4 py-2.5 rounded-full border border-primary/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce delay-100" />
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce delay-200" />
              <span className="text-xs text-primary font-medium ml-1">Mitra is reflecting...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Starter Prompts */}
      <div className="flex flex-wrap gap-2 flex-shrink-0">
        {PROMPT_SUGGESTIONS.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(s)}
            className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-xs font-medium hover:bg-primary-container hover:text-white transition-all duration-200"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="relative flex items-center gap-2 flex-shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Share what is on your mind or ask for a calming practice..."
          className="w-full bg-surface-container-lowest border-2 border-surface-container focus:border-primary rounded-3xl py-4 pl-5 pr-14 text-sm text-on-surface placeholder:text-outline-variant outline-none shadow-ambient transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="absolute right-2.5 w-10 h-10 rounded-2xl bg-primary-container disabled:opacity-40 text-white flex items-center justify-center hover:bg-primary hover:scale-105 active:scale-95 transition-all shadow-sm"
        >
          <Send size={16} />
        </button>
      </form>
    </main>
  );
}
