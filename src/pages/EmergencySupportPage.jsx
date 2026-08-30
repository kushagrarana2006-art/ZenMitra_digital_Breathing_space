import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Phone, MessageSquare, ShieldAlert, Wind, Heart, Sparkles, Volume2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { EMERGENCY_HELPLINES } from '../utils/mockData';
import { soundEngine } from '../utils/audioEngine';

export default function EmergencySupportPage({ onNavigate }) {
  const [selectedCountry, setSelectedCountry] = useState('in'); // 'in', 'us', 'uk', 'ca'
  const [isPanicModeOpen, setIsPanicModeOpen] = useState(false);
  const [panicStepIndex, setPanicStepIndex] = useState(0);
  const [breathPhase, setBreathPhase] = useState('Inhale');
  const [breathTimer, setBreathTimer] = useState(4);

  const countryData = EMERGENCY_HELPLINES[selectedCountry] || EMERGENCY_HELPLINES.in;

  // Box Breathing cycle in Panic Mode: 4s Inhale, 4s Hold, 4s Exhale, 4s Hold
  useEffect(() => {
    let interval;
    if (isPanicModeOpen) {
      soundEngine.playTrack('raga-yaman'); // Play soothing background drone
      const phases = [
        { label: 'Inhale gently through your nose...', color: 'text-primary', duration: 4 },
        { label: 'Hold your breath gently...', color: 'text-secondary', duration: 4 },
        { label: 'Exhale slowly through your mouth...', color: 'text-tertiary', duration: 4 },
        { label: 'Rest in quiet stillness...', color: 'text-primary', duration: 4 },
      ];
      let phaseIdx = 0;

      interval = setInterval(() => {
        phaseIdx = (phaseIdx + 1) % phases.length;
        setBreathPhase(phases[phaseIdx].label);
      }, 4000);
    } else {
      soundEngine.stopAll();
    }
    return () => clearInterval(interval);
  }, [isPanicModeOpen]);

  const panicSteps = [
    { title: "You Are Safe Right Now", text: "Remind yourself: this intense sensation is your nervous system reacting, but you are physically safe and this feeling will pass." },
    { title: "Ground Your Physical Body", text: "Feel your feet pressing firmly into the floor. Drop your shoulders away from your ears. Unclench your jaw." },
    { title: "Follow the Breathing Circle", text: "Sync your breathing with the rhythm below. 4 seconds in, 4 seconds hold, 4 seconds out." },
    { title: "You Are Capable & Calm", text: "With every breath, your heart rate slows. You are reclaiming your calm." }
  ];

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-5xl mx-auto w-full space-y-10">
      {/* Top Banner Alert */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-error-container/60 mb-2">
          <span className="material-symbols-outlined text-error text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            emergency
          </span>
        </div>
        <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold text-error leading-tight">
          Need immediate support?
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          You are not alone. Reach out to a certified crisis lifeline anytime. These dedicated resources are free, confidential, and available 24/7.
        </p>
      </section>

      {/* Immediate Danger Banner */}
      <section className="bg-error-container/40 rounded-3xl p-6 sm:p-7 border-2 border-error/30 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-error text-white flex items-center justify-center flex-shrink-0 shadow-sm">
          <AlertCircle size={26} />
        </div>
        <div className="flex-grow">
          <h3 className="font-headline-md text-lg sm:text-xl font-bold text-on-error-container">
            In immediate danger or facing a medical crisis?
          </h3>
          <p className="font-body-md text-xs sm:text-sm text-on-error-container/90 mt-1 leading-relaxed">
            If you or someone around you is in immediate physical danger, please dial your nationwide emergency services (112 / 911 / 999) or visit the nearest hospital emergency department immediately.
          </p>
        </div>
      </section>

      {/* Panic Attack Grounding Rescue CTA Banner */}
      <section className="bg-gradient-to-br from-white to-[#F0FAF4] rounded-3xl p-6 sm:p-8 border-2 border-primary/30 shadow-ambient flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary-container/20 text-primary flex items-center justify-center flex-shrink-0">
            <Wind size={30} />
          </div>
          <div>
            <h3 className="font-headline-md text-xl font-bold text-on-surface">
              Experiencing a Panic or Overwhelm Spike?
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
              Open our guided 2-minute calming grounding room with rhythmic box breathing and acoustic tones.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsPanicModeOpen(true)}
          className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-primary-container hover:bg-primary text-white font-bold text-sm shadow-ambient hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 flex-shrink-0"
        >
          <Sparkles size={16} />
          <span>Launch Panic Relief</span>
        </button>
      </section>

      {/* Country Selector Tabs */}
      <section className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h3 className="font-headline-md text-2xl font-bold text-on-surface">
            24/7 Crisis Helplines
          </h3>

          <div className="flex bg-[#E7F6ED] p-1 rounded-2xl">
            {[
              { id: 'in', label: '🇮🇳 India' },
              { id: 'us', label: '🇺🇸 USA' },
              { id: 'uk', label: '🇬🇧 UK' },
              { id: 'ca', label: '🇨🇦 Canada' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCountry(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCountry === c.id
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Helplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {countryData.helplines.map((line, idx) => (
            <div
              key={idx}
              className="bento-card p-6 sm:p-7 border border-surface-container flex flex-col justify-between hover:shadow-emergency transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-error bg-error-container/40 px-3 py-1 rounded-full">
                    {line.available}
                  </span>
                  <span className="text-xs text-on-surface-variant">Free & Anonymous</span>
                </div>

                <h4 className="font-bold text-xl text-on-surface mt-2">{line.name}</h4>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {line.desc}
                </p>

                <div className="font-display-lg text-2xl sm:text-3xl font-bold text-error my-4">
                  {line.number}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={line.dialNumber}
                  className="w-full py-3.5 px-4 rounded-2xl bg-error text-white font-bold text-sm shadow-sm hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  {line.type === 'sms' ? <MessageSquare size={18} /> : <Phone size={18} />}
                  <span>{line.type === 'sms' ? 'Text Now' : 'Call Directly'}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guided Panic Grounding Modal */}
      <AnimatePresence>
        {isPanicModeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPanicModeOpen(false)}
              className="absolute inset-0 bg-inverse-surface/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-xl bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-primary/20 text-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7F6ED] text-primary text-xs font-bold mb-4">
                <ShieldAlert size={14} />
                <span>Panic Grounding Mode</span>
              </div>

              <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface mb-2">
                {panicSteps[panicStepIndex].title}
              </h2>
              <p className="text-sm text-on-surface-variant max-w-md mx-auto mb-8">
                {panicSteps[panicStepIndex].text}
              </p>

              {/* Rhythmic Visual Circle */}
              <div className="relative flex items-center justify-center w-52 h-52 mx-auto mb-8">
                <div className="w-48 h-48 rounded-full bg-primary-container/20 animate-breathe flex items-center justify-center border-4 border-primary-container">
                  <Wind size={42} className="text-primary" />
                </div>
                <div className="absolute font-bold text-base text-primary bg-white/90 px-4 py-1.5 rounded-full shadow-sm">
                  {breathPhase}
                </div>
              </div>

              {/* Navigation Steps */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-surface-container">
                <button
                  onClick={() => setPanicStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={panicStepIndex === 0}
                  className="px-4 py-2.5 rounded-xl bg-surface-container text-xs font-semibold disabled:opacity-30"
                >
                  Previous
                </button>

                <div className="flex gap-1.5">
                  {panicSteps.map((_, i) => (
                    <div
                      key={i}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        panicStepIndex === i ? 'bg-primary w-6' : 'bg-surface-container'
                      }`}
                    />
                  ))}
                </div>

                {panicStepIndex < panicSteps.length - 1 ? (
                  <button
                    onClick={() => setPanicStepIndex((prev) => prev + 1)}
                    className="px-5 py-2.5 rounded-xl bg-primary-container text-white text-xs font-semibold shadow-sm hover:bg-primary"
                  >
                    Next Step →
                  </button>
                ) : (
                  <button
                    onClick={() => setIsPanicModeOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold shadow-sm"
                  >
                    I Feel Calmer ✓
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
