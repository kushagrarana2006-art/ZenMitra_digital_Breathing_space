import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, Pause, CheckCircle2, Clock, Eye, Sparkles, X, Volume2, RotateCcw, Wind } from 'lucide-react';
import confetti from 'canvas-confetti';
import { VIDEO_RESOURCES } from '../utils/mockData';

export default function VideoResourcesPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoTimer, setVideoTimer] = useState(300); // 5 mins in secs
  const [breathingText, setBreathingText] = useState('Inhale (4s)');
  const [completedVideos, setCompletedVideos] = useState([]);

  const categories = ['All', 'Meditation', 'Stress', 'Anxiety', 'Sleep', 'Focus'];

  const filteredVideos = VIDEO_RESOURCES.filter((v) => {
    if (selectedCategory !== 'All' && v.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = v.title.toLowerCase().includes(q);
      const matchInstructor = v.instructor.toLowerCase().includes(q);
      const matchTags = v.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchInstructor && !matchTags) return false;
    }
    return true;
  });

  // Guided practice timer
  useEffect(() => {
    let interval;
    if (activeVideo && isVideoPlaying && videoTimer > 0) {
      interval = setInterval(() => {
        setVideoTimer((prev) => {
          if (prev <= 1) {
            setIsVideoPlaying(false);
            if (!completedVideos.includes(activeVideo.id)) {
              setCompletedVideos([...completedVideos, activeVideo.id]);
            }
            confetti({ particleCount: 70, spread: 60 });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeVideo, isVideoPlaying, videoTimer, completedVideos]);

  // Breathing cue cycles
  useEffect(() => {
    let breathInterval;
    if (activeVideo && isVideoPlaying) {
      const steps = ['Inhale gently (4s)', 'Hold with ease (4s)', 'Exhale slowly (4s)', 'Rest in stillness (4s)'];
      let stepIdx = 0;
      breathInterval = setInterval(() => {
        stepIdx = (stepIdx + 1) % steps.length;
        setBreathingText(steps[stepIdx]);
      }, 4000);
    }
    return () => clearInterval(breathInterval);
  }, [activeVideo, isVideoPlaying]);

  const handleOpenVideo = (video) => {
    setActiveVideo(video);
    setIsVideoPlaying(true);
    setVideoTimer(300);
  };

  const handleCloseModal = () => {
    setActiveVideo(null);
    setIsVideoPlaying(false);
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full space-y-10">
      {/* Header & Search */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F6ED] text-primary text-xs font-semibold mb-3">
            <Sparkles size={14} />
            <span>Guided Mindful Visuals</span>
          </div>
          <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface leading-tight">
            Explore tools for a <span className="text-primary-container">healthier mind.</span>
          </h1>
          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant mt-2">
            Curated video practices and breathing sessions to help you find balance, clarity, and calm in your daily life.
          </p>
        </div>

        {/* Search */}
        <div className="w-full md:w-80 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search meditations, breathing..."
            className="w-full bg-[#E7F6ED] border-2 border-transparent focus:border-primary-container rounded-2xl py-3.5 pl-11 pr-4 text-sm text-on-surface outline-none transition-all"
          />
        </div>
      </header>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-label-md text-xs sm:text-sm font-semibold transition-all duration-300 ${
                isSelected
                  ? 'bg-primary-container text-white shadow-ambient border border-primary-container'
                  : 'bg-surface-container-lowest text-on-surface-variant shadow-sm hover:shadow-md border border-surface-variant'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Videos Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((vid) => {
          const isDone = completedVideos.includes(vid.id);
          return (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bento-card p-5 border border-surface-container flex flex-col justify-between group hover:shadow-elevated transition-all"
            >
              <div>
                {/* Thumbnail */}
                <div className="aspect-video w-full rounded-2xl overflow-hidden relative mb-4 shadow-sm">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={() => handleOpenVideo(vid)}
                    className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="w-14 h-14 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-transform">
                      <Play size={24} className="fill-primary ml-1" />
                    </div>
                  </button>

                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 bg-black/60 backdrop-blur-sm text-white rounded-md text-[10px] font-semibold flex items-center gap-1">
                    <Clock size={10} /> {vid.duration}
                  </span>

                  {isDone && (
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-primary-container text-white rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm">
                      <CheckCircle2 size={12} /> Practiced
                    </span>
                  )}
                </div>

                <span className="text-[10px] uppercase font-bold text-primary tracking-wider block">
                  {vid.category}
                </span>
                <h3 className="font-bold text-base text-on-surface mt-1 group-hover:text-primary transition-colors leading-snug">
                  {vid.title}
                </h3>
                <p className="text-xs text-on-surface-variant font-medium mt-1">
                  {vid.instructor}
                </p>

                <p className="text-xs text-on-surface-variant mt-2 line-clamp-2 leading-relaxed">
                  {vid.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {vid.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-surface-container flex items-center justify-between">
                <span className="text-[11px] text-on-surface-variant flex items-center gap-1">
                  <Eye size={12} /> {vid.views} views
                </span>
                <button
                  onClick={() => handleOpenVideo(vid)}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                  Start Practice →
                </button>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Guided Meditation Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-3xl bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-surface-container overflow-hidden"
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-container text-on-surface-variant"
              >
                <X size={22} />
              </button>

              <span className="px-3 py-1 rounded-full bg-[#E7F6ED] text-primary text-xs font-bold">
                {activeVideo.category} • Guided Practice
              </span>

              <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-2 mb-4">
                {activeVideo.title}
              </h3>

              {/* Visual Practice Screen */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-inverse-surface flex flex-col items-center justify-center shadow-md">
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />

                {/* Animated Breathing Circle Overlay */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
                  <div
                    className={`w-32 h-32 rounded-full border-4 border-primary-container flex items-center justify-center bg-primary/20 backdrop-blur-sm transition-all duration-1000 ${
                      isVideoPlaying ? 'animate-breathe' : ''
                    }`}
                  >
                    <Wind size={36} className="text-white" />
                  </div>

                  <div className="mt-4 font-bold text-lg text-white drop-shadow-md">
                    {isVideoPlaying ? breathingText : 'Paused'}
                  </div>

                  <div className="text-sm font-mono font-bold text-primary-fixed mt-1">
                    Time Remaining: {formatTimer(videoTimer)}
                  </div>
                </div>

                {/* Player Controls Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex items-center justify-between z-20">
                  <button
                    onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
                  >
                    {isVideoPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                  </button>

                  <div className="text-xs text-white font-medium">
                    {activeVideo.instructor}
                  </div>

                  <button
                    onClick={() => setVideoTimer(300)}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
                    title="Restart Timer"
                  >
                    <RotateCcw size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <p className="text-xs text-on-surface-variant max-w-md">
                  Keep your eyes gently rested, back straight, and allow yourself to follow the visual rhythm.
                </p>
                <button
                  onClick={() => {
                    setCompletedVideos([...completedVideos, activeVideo.id]);
                    handleCloseModal();
                    confetti({ particleCount: 50, spread: 60 });
                  }}
                  className="py-2.5 px-5 rounded-2xl bg-primary-container hover:bg-primary text-white font-bold text-xs shadow-ambient"
                >
                  Mark Completed ✓
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
