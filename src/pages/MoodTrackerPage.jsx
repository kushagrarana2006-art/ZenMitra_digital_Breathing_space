import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Lightbulb, ArrowRight, Calendar, Plus, Check, TrendingUp, Heart, BookOpen, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getStoredMoodLogs, saveMoodLog } from '../utils/storage';

const MOOD_OPTIONS = [
  { score: 1, label: 'Awful', icon: 'sentiment_very_dissatisfied', bg: 'bg-error-container/30 hover:bg-error-container/60', text: 'text-error', border: 'border-error' },
  { score: 2, label: 'Bad', icon: 'sentiment_dissatisfied', bg: 'bg-tertiary-container/30 hover:bg-tertiary-container/60', text: 'text-tertiary', border: 'border-tertiary' },
  { score: 3, label: 'Okay', icon: 'sentiment_neutral', bg: 'bg-surface-variant hover:bg-surface-variant/80', text: 'text-on-surface', border: 'border-outline' },
  { score: 4, label: 'Good', icon: 'sentiment_satisfied', bg: 'bg-secondary-container/30 hover:bg-secondary-container/60', text: 'text-secondary', border: 'border-secondary' },
  { score: 5, label: 'Great', icon: 'sentiment_very_satisfied', bg: 'bg-primary-container/30 hover:bg-primary-container/60', text: 'text-primary', border: 'border-primary' }
];

const EMOTION_TAGS = [
  'Grateful', 'Anxious', 'Calm', 'Overwhelmed', 'Tired', 'Energized', 'Productive', 'Lonely', 'Peaceful', 'Hopeful'
];

const INSIGHTS_BY_SCORE = {
  1: "You're holding a lot right now. Give yourself permission to pause and take 5 slow deep breaths.",
  2: "Challenging days happen. Try listening to Raga Yaman or speaking to our AI companion Mitra.",
  3: "A balanced, steady day. Take a brief mindful walk to recharge your evening.",
  4: "Your positive momentum is shining! Take a moment to write down what went well today.",
  5: "Radiant energy today! Consider sharing your positive vibe or enjoying an uplifting soundscape."
};

export default function MoodTrackerPage({ onNavigate }) {
  const [moodLogs, setMoodLogs] = useState(getStoredMoodLogs());
  const [selectedScore, setSelectedScore] = useState(3);
  const [selectedEmotion, setSelectedEmotion] = useState('Calm');
  const [journalNote, setJournalNote] = useState('');
  const [timeFilter, setTimeFilter] = useState('This Week');
  const [isLoggedSuccess, setIsLoggedSuccess] = useState(false);
  const [hoveredBarIndex, setHoveredBarIndex] = useState(null);

  const selectedMoodObj = MOOD_OPTIONS.find((m) => m.score === selectedScore) || MOOD_OPTIONS[2];

  const handleLogMood = (e) => {
    e.preventDefault();

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayName = days[new Date().getDay()];

    const newEntry = {
      id: String(Date.now()),
      date: todayName,
      score: selectedScore,
      label: selectedMoodObj.label,
      emotion: selectedEmotion,
      note: journalNote.trim() || 'Logged without specific note.',
      timestamp: Date.now()
    };

    const updated = saveMoodLog(newEntry);
    setMoodLogs(updated);
    setIsLoggedSuccess(true);
    setJournalNote('');

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#39B77A', '#93F3BC', '#006D42']
    });

    setTimeout(() => setIsLoggedSuccess(false), 3000);
  };

  const latestScore = moodLogs[moodLogs.length - 1]?.score || selectedScore;
  const currentInsight = INSIGHTS_BY_SCORE[latestScore] || INSIGHTS_BY_SCORE[3];

  // Calculate streak & averages
  const averageScore = (moodLogs.reduce((acc, log) => acc + log.score, 0) / (moodLogs.length || 1)).toFixed(1);
  const streakDays = moodLogs.length;

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full">
      {/* Header */}
      <header className="mb-xl text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F6ED] text-primary text-xs font-semibold mb-3">
          <TrendingUp size={14} />
          <span>Mindful Daily Check-in</span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold text-on-background mb-2">
          Your wellbeing, one day at a time.
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl">
          Track your mood, understand your emotional patterns, and find your balance in our digital breathing space.
        </p>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Mood Entry Card (Span 8) */}
        <section className="bento-card bento-shadow md:col-span-8 p-6 sm:p-8 flex flex-col justify-between border border-surface-container">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
                How are you feeling today?
              </h2>
              <span className="text-xs font-bold px-3 py-1 bg-surface-container text-primary rounded-full">
                🔥 {streakDays} Day Streak
              </span>
            </div>

            {/* Mood Selectors */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 py-2">
              {MOOD_OPTIONS.map((m) => {
                const isSelected = selectedScore === m.score;
                return (
                  <button
                    key={m.score}
                    onClick={() => setSelectedScore(m.score)}
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center gap-1 transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? `${m.bg} ring-4 ring-primary/30 scale-110 shadow-ambient font-bold`
                        : `${m.bg} opacity-75 hover:opacity-100 hover:scale-105`
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-3xl sm:text-4xl ${m.text}`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {m.icon}
                    </span>
                    <span className={`text-xs ${m.text}`}>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Emotion Tag Picker */}
            <div className="mt-8">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2.5">
                What describes your mood best?
              </label>
              <div className="flex flex-wrap gap-2">
                {EMOTION_TAGS.map((tag) => {
                  const isTagSelected = selectedEmotion === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedEmotion(tag)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        isTagSelected
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-[#E7F6ED] text-on-surface hover:bg-primary/10'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Journal Note */}
            <div className="mt-6">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
                Add a quick thought or gratitude (Optional)
              </label>
              <textarea
                rows={2}
                value={journalNote}
                onChange={(e) => setJournalNote(e.target.value)}
                placeholder="What contributed to how you feel today? Any small wins?"
                className="w-full bg-[#E7F6ED] border-none rounded-2xl p-4 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-6 flex items-center justify-between pt-4 border-t border-surface-container">
            <span className="text-xs text-on-surface-variant">
              Selected: <strong className="text-primary">{selectedMoodObj.label}</strong> • {selectedEmotion}
            </span>
            <button
              onClick={handleLogMood}
              className="py-3 px-6 rounded-2xl bg-primary-container hover:bg-primary text-white font-semibold text-sm shadow-ambient hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
            >
              {isLoggedSuccess ? (
                <>
                  <Check size={16} />
                  <span>Logged for Today!</span>
                </>
              ) : (
                <>
                  <Plus size={16} />
                  <span>Save Check-In</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Insight Card (Span 4) */}
        <section className="bento-card bento-shadow md:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#F0FAF4] border border-primary/10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-primary-container/20 text-primary flex items-center justify-center">
                <Lightbulb size={18} />
              </div>
              <h3 className="font-label-md text-xs font-bold text-primary uppercase tracking-wider">
                Daily Zen Insight
              </h3>
            </div>
            <p className="font-body-lg text-base sm:text-lg text-on-surface italic leading-relaxed">
              "{currentInsight}"
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-primary/10 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs text-on-surface-variant font-medium">
              <span>7-Day Mood Average</span>
              <span className="font-bold text-primary text-sm">{averageScore} / 5.0</span>
            </div>
            <button
              onClick={() => onNavigate('music')}
              className="text-primary font-label-md text-xs font-bold flex items-center justify-end gap-1 hover:underline"
            >
              Try Calming Soundscapes <ArrowRight size={14} />
            </button>
          </div>
        </section>

        {/* Chart Section (Span 8) */}
        <section className="bento-card bento-shadow md:col-span-8 p-6 sm:p-8 flex flex-col border border-surface-container">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-headline-md text-xl font-bold text-on-surface">
                Week at a Glance
              </h2>
              <p className="text-xs text-on-surface-variant">Hover over any day to see emotional breakdown</p>
            </div>

            <div className="relative">
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="bg-[#E7F6ED] text-primary px-3.5 py-1.5 rounded-full font-label-sm text-xs font-semibold border-none outline-none cursor-pointer hover:bg-[#d0eedc] transition-colors"
              >
                <option value="This Week">This Week</option>
                <option value="Last Week">Last Week</option>
                <option value="This Month">This Month</option>
              </select>
            </div>
          </div>

          {/* Interactive Chart Bars */}
          <div className="flex-grow flex items-end justify-between gap-3 h-52 relative pt-10 px-2 sm:px-6">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-15 pt-8">
              <div className="border-t border-on-surface-variant w-full" />
              <div className="border-t border-on-surface-variant w-full" />
              <div className="border-t border-on-surface-variant w-full" />
              <div className="border-t border-on-surface-variant w-full" />
            </div>

            {/* Bars */}
            {moodLogs.slice(-7).map((log, idx) => {
              const heightPercent = Math.max(20, (log.score / 5) * 100);
              const moodTheme = MOOD_OPTIONS.find((m) => m.score === log.score) || MOOD_OPTIONS[2];
              const isHovered = hoveredBarIndex === idx;

              return (
                <div
                  key={log.id || idx}
                  onMouseEnter={() => setHoveredBarIndex(idx)}
                  onMouseLeave={() => setHoveredBarIndex(null)}
                  className="w-full flex flex-col items-center gap-2 z-10 group cursor-pointer"
                >
                  <div className="w-full max-w-[42px] relative flex flex-col items-center">
                    {/* Tooltip */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: -30 }}
                          exit={{ opacity: 0 }}
                          className="absolute -top-4 bg-surface-container-lowest text-on-surface px-3 py-1.5 rounded-xl shadow-elevated text-xs font-semibold whitespace-nowrap z-30 border border-surface-container flex flex-col items-center pointer-events-none"
                        >
                          <span className="font-bold text-primary">{log.label} ({log.score}/5)</span>
                          <span className="text-[10px] text-on-surface-variant">{log.emotion}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Bar Pillar */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.05 }}
                      className={`w-full rounded-t-xl transition-all duration-300 ${
                        log.score >= 4
                          ? 'bg-primary-container'
                          : log.score === 3
                          ? 'bg-secondary-container'
                          : log.score === 2
                          ? 'bg-tertiary-container'
                          : 'bg-error-container'
                      } ${isHovered ? 'brightness-110 scale-x-105' : 'opacity-90'}`}
                      style={{ minHeight: '30px' }}
                    />
                  </div>
                  <span className="font-label-sm text-xs text-on-surface-variant font-medium">
                    {log.date}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Journal History (Span 4) */}
        <section className="bento-card bento-shadow md:col-span-4 p-6 sm:p-8 flex flex-col border border-surface-container">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-primary" />
              <h3 className="font-headline-md text-lg font-bold text-on-surface">
                Recent Notes
              </h3>
            </div>
            <span className="text-xs text-on-surface-variant">{moodLogs.length} logs</span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-60 pr-1">
            {moodLogs.slice(-4).reverse().map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-2xl bg-surface-container-low border border-surface-container text-left"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-primary">{log.date} • {log.label}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-on-surface-variant font-medium">
                    {log.emotion}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant line-clamp-2">{log.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
