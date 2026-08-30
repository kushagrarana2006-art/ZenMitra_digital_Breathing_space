import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, Pause, Calendar, Heart, Shield, ArrowRight, Wind, MessageCircle, Smile, RefreshCw } from 'lucide-react';
import { SOUND_TRACKS } from '../utils/mockData';

const DAILY_QUOTES = [
  { text: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
  { text: "You don’t have to control your thoughts. You just have to stop letting them control you.", author: "Dan Millman" },
  { text: "Within you, there is a stillness and a sanctuary to which you can retreat at any time.", author: "Hermann Hesse" },
  { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
];

export default function HomePage({
  onNavigate,
  onPlayTrack,
  currentTrack,
  isPlaying,
  onQuickMoodSelect
}) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [breathingStep, setBreathingStep] = useState('Inhale');
  const [isBreathingActive, setIsBreathingActive] = useState(false);

  const activeSound = SOUND_TRACKS[0]; // Evening Calm

  const nextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % DAILY_QUOTES.length);
  };

  const handleStartBreathing = () => {
    setIsBreathingActive(true);
    let count = 0;
    const interval = setInterval(() => {
      count = (count + 1) % 3;
      if (count === 0) setBreathingStep('Inhale deeply (4s)...');
      else if (count === 1) setBreathingStep('Hold gently (4s)...');
      else setBreathingStep('Exhale slowly (4s)...');
    }, 4000);

    setTimeout(() => {
      clearInterval(interval);
      setIsBreathingActive(false);
      setBreathingStep('Complete! Notice the calm.');
    }, 24000);
  };

  return (
    <main className="flex-grow flex flex-col gap-section px-margin-mobile md:px-margin-desktop py-8 max-w-7xl mx-auto w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[70vh] flex flex-col lg:flex-row items-center justify-between gap-xl rounded-3xl bg-surface-container-lowest shadow-ambient p-6 sm:p-8 md:p-12 overflow-hidden bento-hover">
        <div className="w-full lg:w-1/2 flex flex-col gap-6 z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F6ED] text-primary text-xs font-semibold w-max shadow-sm">
            <Sparkles size={14} />
            <span>A Softer Digital Space</span>
          </div>

          <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-tight text-on-surface font-bold">
            Your mind deserves a softer place to land.
          </h1>

          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-lg leading-relaxed">
            Find clarity, emotional support, and a moment of genuine calm in your busy digital life. ZenMitra is your personal breathing sanctuary.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('mood')}
              className="font-label-md text-sm sm:text-base px-6 sm:px-8 py-3.5 bg-primary-container text-white font-semibold rounded-2xl hover:bg-primary transition-all duration-300 ease-out hover:scale-[1.03] active:scale-95 shadow-ambient flex items-center gap-2"
            >
              <span>Start your journey</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => onPlayTrack(activeSound)}
              className="font-label-md text-sm sm:text-base px-5 py-3.5 bg-[#F0FAF4] text-primary font-semibold rounded-2xl hover:bg-surface-container transition-all duration-300 ease-out hover:scale-[1.02] flex items-center gap-2 border border-primary/20"
            >
              {isPlaying && currentTrack?.id === activeSound.id ? (
                <>
                  <Pause size={18} className="fill-primary" />
                  <span>Pause Soundscape</span>
                </>
              ) : (
                <>
                  <Play size={18} className="fill-primary" />
                  <span>Play Raga Yaman</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero Visual Area */}
        <div className="w-full lg:w-1/2 relative h-[360px] sm:h-[420px] lg:h-[480px] flex items-center justify-center">
          {/* Decorative background blob */}
          <div className="absolute inset-0 bg-secondary-container opacity-35 blur-3xl rounded-full scale-110 pointer-events-none" />
          
          <img
            className="w-full h-full object-cover rounded-3xl z-0 shadow-ambient transition-transform duration-700 hover:scale-[1.02]"
            data-alt="Calm zen landscape illustration"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_dy9GPfplCqeRrfyWC3dm69hvUdEFE3VTz3XG1ydzKHhjKI4ZjPzwCAIlHTL3eiOfgSGlpFcBucKHiMXIqDlSPro7fQ4Fu_Uejhd81eF5vdAMTNNSMkNsj6nxScRdDbqfNOO7SjPX7oeczFfyOsRpY8Py-976s1A5SgC5L9HNmcRRFfkmSy4RjnGaTSsJQQhn6RCbac9jwh9vyZX8gzx5eGAz48tIPTl7KMI8wCyoiHUUCjEgW96P"
          />

          {/* Floating UI Card 1: Mood Today */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            onClick={() => onNavigate('mood')}
            className="absolute top-6 left-4 sm:left-8 bg-surface-container-lowest/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-elevated cursor-pointer hover:scale-105 transition-transform border border-surface-container flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-[#E7F6ED] flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined text-2xl">psychology</span>
            </div>
            <div>
              <span className="font-label-md text-xs sm:text-sm font-bold text-on-surface block">
                Mood today?
              </span>
              <span className="text-[11px] text-on-surface-variant">Check in 1-click</span>
            </div>
          </motion.div>

          {/* Floating UI Card 2: Daily Calm */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            onClick={() => onNavigate('music')}
            className="absolute bottom-8 right-4 sm:right-8 bg-surface-container-lowest/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-elevated cursor-pointer hover:scale-105 transition-transform border border-surface-container flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-secondary-container/40 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-2xl">self_improvement</span>
            </div>
            <div>
              <span className="font-label-md text-xs sm:text-sm font-bold text-on-surface block">
                Daily Calm Sound
              </span>
              <span className="text-[11px] text-on-surface-variant">Indian Classical Ragas</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Mood Check-In Bar */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-ambient border border-surface-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
              How are you feeling right now?
            </h3>
            <p className="text-sm text-on-surface-variant mt-1">
              Select an emotion for personalized calm recommendations.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {[
              { label: 'Awful', score: 1, icon: 'sentiment_very_dissatisfied', bg: 'bg-error-container/30 text-error hover:bg-error-container/60' },
              { label: 'Stressed', score: 2, icon: 'sentiment_dissatisfied', bg: 'bg-tertiary-container/30 text-tertiary hover:bg-tertiary-container/60' },
              { label: 'Okay', score: 3, icon: 'sentiment_neutral', bg: 'bg-surface-variant text-on-surface hover:bg-surface-variant/80' },
              { label: 'Good', score: 4, icon: 'sentiment_satisfied', bg: 'bg-secondary-container/30 text-secondary hover:bg-secondary-container/60' },
              { label: 'Great', score: 5, icon: 'sentiment_very_satisfied', bg: 'bg-primary-container/30 text-primary hover:bg-primary-container/60' }
            ].map((m) => (
              <button
                key={m.label}
                onClick={() => {
                  if (onQuickMoodSelect) onQuickMoodSelect(m.score, m.label);
                  onNavigate('mood');
                }}
                className={`p-3 sm:px-4 sm:py-3 rounded-2xl flex flex-col items-center gap-1 transition-all duration-300 hover:scale-110 active:scale-95 ${m.bg}`}
              >
                <span className="material-symbols-outlined text-2xl">{m.icon}</span>
                <span className="text-xs font-semibold">{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Card Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Bento 1: AI Mitra Companion (Span 7) */}
        <div
          onClick={() => onNavigate('ai-support')}
          className="bento-card md:col-span-7 p-6 sm:p-8 flex flex-col justify-between cursor-pointer group bg-gradient-to-br from-white to-[#F0FAF4] border border-surface-container"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-primary-container/15 text-primary text-xs font-bold uppercase tracking-wider">
                AI Companion
              </span>
              <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:translate-x-1 transition-transform">
                <ArrowRight size={18} />
              </div>
            </div>
            <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-2">
              Talk to Mitra: Your Empathetic Wellness Guide
            </h3>
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant max-w-md">
              A private, non-judgmental conversational AI trained in cognitive reframing, grounding exercises, and daily emotional support.
            </p>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-white shadow-sm border border-primary/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-container text-white flex items-center justify-center flex-shrink-0">
              <Sparkles size={16} />
            </div>
            <p className="text-xs text-on-surface italic">
              "I’m feeling slightly overwhelmed by deadlines today..."
            </p>
            <span className="text-xs font-bold text-primary ml-auto flex-shrink-0">Chat Now →</span>
          </div>
        </div>

        {/* Bento 2: Indian Ragas & Sound Therapy (Span 5) */}
        <div
          onClick={() => onNavigate('music')}
          className="bento-card md:col-span-5 p-6 sm:p-8 flex flex-col justify-between cursor-pointer group border border-surface-container"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-secondary-container/40 text-secondary text-xs font-bold uppercase tracking-wider">
                Sound Therapy
              </span>
              <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-secondary group-hover:translate-x-1 transition-transform">
                <ArrowRight size={18} />
              </div>
            </div>
            <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-2">
              Therapeutic Soundscapes & Classical Ragas
            </h3>
            <p className="text-sm text-on-surface-variant">
              Ancient acoustic frequencies scientifically proven to lower cortisol, synchronize brainwaves, and induce rest.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between pt-4 border-t border-surface-container">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
              <span className="text-xs font-semibold text-primary">6 Soundscapes Ready</span>
            </div>
            <span className="text-xs font-bold text-primary group-hover:underline">Explore Music →</span>
          </div>
        </div>

        {/* Bento 3: Certified Professional Sessions (Span 6) */}
        <div
          onClick={() => onNavigate('sessions')}
          className="bento-card md:col-span-6 p-6 sm:p-8 flex flex-col justify-between cursor-pointer group border border-surface-container"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-tertiary-container/30 text-tertiary text-xs font-bold uppercase tracking-wider">
                Professional Care
              </span>
              <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-tertiary group-hover:translate-x-1 transition-transform">
                <ArrowRight size={18} />
              </div>
            </div>
            <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-2">
              Find Your Certified Therapist
            </h3>
            <p className="text-sm text-on-surface-variant">
              Book confidential 1-on-1 sessions with licensed psychologists across multiple languages and specialties.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-primary">
            <Calendar size={16} />
            <span>Slots Available Today & Tomorrow</span>
          </div>
        </div>

        {/* Bento 4: Interactive Micro-Breathing Tool (Span 6) */}
        <div className="bento-card md:col-span-6 p-6 sm:p-8 flex flex-col justify-between border border-surface-container bg-[#F7FBF8]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-primary-container/20 text-primary text-xs font-bold uppercase tracking-wider">
                1-Minute Grounding
              </span>
              <Wind size={20} className="text-primary" />
            </div>
            <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-2">
              Box Breathing Reset
            </h3>
            <p className="text-sm text-on-surface-variant">
              Tap below to start an instant 4-4-4 breathing cycle to calm your nervous system.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center py-2">
            <div className="relative flex items-center justify-center w-24 h-24 mb-3">
              <div className={`w-20 h-20 rounded-full bg-primary-container/25 ${isBreathingActive ? 'animate-breathe' : ''}`} />
              <Wind size={28} className="absolute text-primary" />
            </div>
            <div className="text-sm font-bold text-primary mb-3">
              {isBreathingActive ? breathingStep : 'Ready to begin'}
            </div>
            <button
              onClick={handleStartBreathing}
              disabled={isBreathingActive}
              className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-container transition-all active:scale-95 shadow-sm"
            >
              {isBreathingActive ? 'Breathing in progress...' : 'Start 1-Min Breath'}
            </button>
          </div>
        </div>
      </section>

      {/* Quote of the Day Card */}
      <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-surface-container">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white text-primary flex items-center justify-center shadow-sm flex-shrink-0">
            <span className="material-symbols-outlined text-3xl">format_quote</span>
          </div>
          <div>
            <p className="font-body-lg text-base sm:text-lg text-on-surface italic font-medium">
              "{DAILY_QUOTES[quoteIndex].text}"
            </p>
            <span className="text-xs text-on-surface-variant font-bold mt-1 block">
              — {DAILY_QUOTES[quoteIndex].author}
            </span>
          </div>
        </div>

        <button
          onClick={nextQuote}
          className="p-3 rounded-2xl bg-white hover:bg-surface-container text-primary shadow-sm hover:scale-105 transition-all flex items-center gap-2 text-xs font-semibold flex-shrink-0"
          title="New Quote"
        >
          <RefreshCw size={16} />
          <span>Inspire Me</span>
        </button>
      </section>
    </main>
  );
}
