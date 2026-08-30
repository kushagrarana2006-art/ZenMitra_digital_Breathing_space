import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Heart, Sparkles, Volume2, Clock, Sliders, Music, Radio, Check, Moon, Zap, CloudRain, Waves } from 'lucide-react';
import { SOUND_TRACKS } from '../utils/mockData';
import { soundEngine } from '../utils/audioEngine';
import { getStoredSavedTracks, toggleSaveTrack } from '../utils/storage';

export default function MusicTherapyPage({
  currentTrack,
  isPlaying,
  onPlayTrack,
  onPauseTrack
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [savedTracks, setSavedTracks] = useState(getStoredSavedTracks());
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState(0);
  const [timerRemainingSecs, setTimerRemainingSecs] = useState(0);
  const [mixerStems, setMixerStems] = useState({
    rain: 0,
    waves: 0,
    drone: 0,
    binaural: 0
  });

  const categories = ['All', 'Ragas', 'Sleep', 'Focus', 'Nature', 'Meditation'];

  const filteredTracks = selectedCategory === 'All'
    ? SOUND_TRACKS
    : SOUND_TRACKS.filter((t) => t.category.toLowerCase() === selectedCategory.toLowerCase());

  const featured = currentTrack || SOUND_TRACKS[0];
  const isFeaturedFavorite = savedTracks.includes(featured.id);

  // Sleep Timer countdown
  useEffect(() => {
    let interval;
    if (timerRemainingSecs > 0 && isPlaying) {
      interval = setInterval(() => {
        setTimerRemainingSecs((prev) => {
          if (prev <= 1) {
            onPauseTrack();
            setSleepTimerMinutes(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRemainingSecs, isPlaying, onPauseTrack]);

  const handleSetTimer = (mins) => {
    setSleepTimerMinutes(mins);
    setTimerRemainingSecs(mins * 60);
  };

  const handleToggleFavorite = (trackId) => {
    const updated = toggleSaveTrack(trackId);
    setSavedTracks(updated);
  };

  const handleStemVolumeChange = (stem, val) => {
    const vol = parseFloat(val);
    setMixerStems((prev) => ({ ...prev, [stem]: vol }));
    soundEngine.setStemVolume(stem, vol);
  };

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full space-y-12">
      {/* Header */}
      <header className="text-center pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F6ED] text-primary text-xs font-semibold mb-3">
          <Music size={14} />
          <span>Acoustic Medicine & Frequency Healing</span>
        </div>
        <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold text-on-background mb-3">
          Find your calm through sound.
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto">
          Immerse yourself in therapeutic soundscapes and ancient Indian classical ragas designed to lower stress, improve cognitive flow, and guide restorative rest.
        </p>
      </header>

      {/* Featured Master Player Card */}
      <section className="w-full max-w-5xl mx-auto bg-surface-container-lowest rounded-3xl bento-shadow p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden border border-surface-container hover:shadow-elevated transition-all">
        {/* Ambient Glow Blob */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary-container opacity-10 rounded-full blur-3xl pointer-events-none" />

        {/* Cover Art */}
        <div className="w-full md:w-5/12 aspect-square rounded-2xl overflow-hidden relative shadow-md flex-shrink-0 group">
          <img
            src={featured.cover}
            alt={featured.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/25 flex items-center justify-center transition-opacity">
            <button
              onClick={() => (isPlaying ? onPauseTrack() : onPlayTrack(featured))}
              className="w-20 h-20 bg-surface-container-lowest/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-xl hover:scale-110 active:scale-95 transition-all"
            >
              {isPlaying && currentTrack?.id === featured.id ? (
                <Pause size={36} className="fill-primary" />
              ) : (
                <Play size={36} className="fill-primary ml-1" />
              )}
            </button>
          </div>

          {/* Animated sound equalizer pill */}
          {isPlaying && currentTrack?.id === featured.id && (
            <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md rounded-xl p-2 flex items-center justify-center gap-1">
              <div className="w-1 bg-primary-container wave-bar" />
              <div className="w-1 bg-primary-container wave-bar" />
              <div className="w-1 bg-primary-container wave-bar" />
              <div className="w-1 bg-primary-container wave-bar" />
              <span className="text-[11px] text-white font-medium ml-2">Playing Active Wave</span>
            </div>
          )}
        </div>

        {/* Info & Master Controls */}
        <div className="w-full md:w-7/12 flex flex-col justify-between flex-grow">
          <div>
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="inline-block px-3 py-1 bg-surface-container text-primary font-label-sm text-xs font-bold rounded-full mb-2">
                  {featured.category} • Featured Therapy
                </span>
                <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-background">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-primary font-semibold mt-1">
                  {featured.subtitle}
                </p>
              </div>

              <button
                onClick={() => handleToggleFavorite(featured.id)}
                className={`p-3 rounded-full transition-colors ${
                  isFeaturedFavorite
                    ? 'text-error bg-error-container/30'
                    : 'bg-surface-container hover:bg-surface-variant text-on-surface-variant'
                }`}
                title="Save to Favorites"
              >
                <Heart size={20} className={isFeaturedFavorite ? 'fill-error' : ''} />
              </button>
            </div>

            <p className="text-sm text-on-surface-variant mt-3 leading-relaxed">
              {featured.description}
            </p>

            {/* Benefits Chips */}
            <div className="flex flex-wrap gap-2 mt-4">
              {featured.benefits.map((b) => (
                <span
                  key={b}
                  className="text-xs px-3 py-1 rounded-full bg-[#E7F6ED] text-on-surface font-medium flex items-center gap-1"
                >
                  <Check size={12} className="text-primary" /> {b}
                </span>
              ))}
            </div>
          </div>

          {/* Sleep Timer & Play Trigger */}
          <div className="mt-8 pt-6 border-t border-surface-container flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Moon size={16} className="text-on-surface-variant" />
              <span className="text-xs text-on-surface-variant font-medium">Sleep Timer:</span>
              <div className="flex gap-1">
                {[0, 15, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => handleSetTimer(mins)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      sleepTimerMinutes === mins
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {mins === 0 ? 'Off' : `${mins}m`}
                  </button>
                ))}
              </div>
              {timerRemainingSecs > 0 && (
                <span className="text-xs font-bold text-primary ml-1">
                  ({Math.floor(timerRemainingSecs / 60)}m {timerRemainingSecs % 60}s)
                </span>
              )}
            </div>

            <button
              onClick={() => (isPlaying ? onPauseTrack() : onPlayTrack(featured))}
              className="py-3 px-6 rounded-2xl bg-primary-container hover:bg-primary text-white font-semibold text-sm shadow-ambient hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              {isPlaying && currentTrack?.id === featured.id ? (
                <>
                  <Pause size={18} />
                  <span>Pause Session</span>
                </>
              ) : (
                <>
                  <Play size={18} />
                  <span>Play Soundscape</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Soundscape Multi-Stem Mixer */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-ambient border border-surface-container">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E7F6ED] flex items-center justify-center text-primary">
              <Sliders size={20} />
            </div>
            <div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface">
                Custom Ambience Mixer
              </h3>
              <p className="text-xs text-on-surface-variant">
                Blend live nature stems and harmonic drones together to create your perfect space
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 'rain', label: 'Monsoon Rain', icon: CloudRain, color: 'text-primary' },
            { id: 'waves', label: 'Ocean Waves', icon: Waves, color: 'text-secondary' },
            { id: 'drone', label: 'Tanpura Drone', icon: Music, color: 'text-tertiary' },
            { id: 'binaural', label: '432Hz Binaural', icon: Sparkles, color: 'text-primary' },
          ].map((stem) => {
            const Icon = stem.icon;
            const vol = mixerStems[stem.id];
            return (
              <div
                key={stem.id}
                className="p-4 rounded-2xl bg-[#F0FAF4] border border-primary/10 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className={stem.color} />
                    <span className="text-xs font-bold text-on-surface">{stem.label}</span>
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {Math.round(vol * 100)}%
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={vol}
                  onChange={(e) => handleStemVolumeChange(stem.id, e.target.value)}
                  className="w-full h-2 bg-surface-container rounded-lg cursor-pointer"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Category Filter Tabs & Track Catalog */}
      <section className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h3 className="font-headline-md text-2xl font-bold text-on-surface">
            Therapy Library
          </h3>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTracks.map((t) => {
            const isPlayingThis = isPlaying && currentTrack?.id === t.id;
            const isFav = savedTracks.includes(t.id);

            return (
              <div
                key={t.id}
                className={`bento-card p-5 border flex flex-col justify-between transition-all ${
                  isPlayingThis
                    ? 'border-primary ring-2 ring-primary/20 bg-gradient-to-b from-white to-[#F0FAF4]'
                    : 'border-surface-container'
                }`}
              >
                <div>
                  <div className="aspect-video w-full rounded-2xl overflow-hidden relative mb-4 shadow-sm group">
                    <img src={t.cover} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <button
                      onClick={() => (isPlayingThis ? onPauseTrack() : onPlayTrack(t))}
                      className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                        {isPlayingThis ? <Pause size={22} className="fill-primary" /> : <Play size={22} className="fill-primary ml-0.5" />}
                      </div>
                    </button>
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 text-white rounded-md text-[10px] font-semibold">
                      {t.formattedDuration}
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-primary tracking-wider block">
                        {t.category}
                      </span>
                      <h4 className="font-bold text-base text-on-surface mt-0.5">{t.title}</h4>
                      <p className="text-xs text-on-surface-variant">{t.subtitle}</p>
                    </div>

                    <button
                      onClick={() => handleToggleFavorite(t.id)}
                      className={`p-2 rounded-full transition-colors ${
                        isFav ? 'text-error' : 'text-on-surface-variant hover:text-error'
                      }`}
                    >
                      <Heart size={16} className={isFav ? 'fill-error' : ''} />
                    </button>
                  </div>

                  <p className="text-xs text-on-surface-variant mt-2 line-clamp-2">
                    {t.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-surface-container flex items-center justify-between">
                  <span className="text-[11px] text-primary font-semibold">
                    {isPlayingThis ? '✨ Active Playing' : '432Hz Tuned'}
                  </span>
                  <button
                    onClick={() => (isPlayingThis ? onPauseTrack() : onPlayTrack(t))}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    {isPlayingThis ? 'Pause' : 'Start Session'} →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
