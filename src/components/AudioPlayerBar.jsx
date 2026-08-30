import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Heart, X, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { SOUND_TRACKS } from '../utils/mockData';
import { soundEngine } from '../utils/audioEngine';
import { getStoredSavedTracks, toggleSaveTrack } from '../utils/storage';

export default function AudioPlayerBar({
  currentTrack,
  isPlaying,
  onPlayPause,
  onTrackChange,
  onClosePlayer
}) {
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [savedTracks, setSavedTracks] = useState(getStoredSavedTracks());
  const [isExpanded, setIsExpanded] = useState(false);

  const track = currentTrack || SOUND_TRACKS[0];
  const isFavorite = savedTracks.includes(track.id);

  // Simulated progress timer for smooth track progress visualization
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= track.duration) {
            // loop or advance
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, track.duration]);

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0) setIsMuted(false);
    soundEngine.setMasterVolume(val);
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      soundEngine.setMasterVolume(volume);
    } else {
      setIsMuted(true);
      soundEngine.setMasterVolume(0);
    }
  };

  const handleToggleFavorite = () => {
    const updated = toggleSaveTrack(track.id);
    setSavedTracks(updated);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  const handleNextTrack = () => {
    const currentIndex = SOUND_TRACKS.findIndex((t) => t.id === track.id);
    const nextIndex = (currentIndex + 1) % SOUND_TRACKS.length;
    onTrackChange(SOUND_TRACKS[nextIndex]);
    setProgress(0);
  };

  const handlePrevTrack = () => {
    const currentIndex = SOUND_TRACKS.findIndex((t) => t.id === track.id);
    const prevIndex = (currentIndex - 1 + SOUND_TRACKS.length) % SOUND_TRACKS.length;
    onTrackChange(SOUND_TRACKS[prevIndex]);
    setProgress(0);
  };

  if (!currentTrack && !isPlaying) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-4 left-4 right-4 md:left-8 md:right-8 z-40 max-w-5xl mx-auto"
    >
      <div className="bg-surface-container-lowest/95 dark:bg-inverse-surface/95 backdrop-blur-lg border border-primary-container/20 rounded-3xl p-3 sm:p-4 shadow-elevated transition-all">
        {/* Progress bar line */}
        <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden mb-3 relative cursor-pointer group">
          <div
            className="bg-primary-container h-full transition-all duration-300 rounded-full relative"
            style={{ width: `${(progress / track.duration) * 100}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Track Info */}
          <div className="flex items-center gap-3 min-w-0 max-w-[200px] sm:max-w-xs">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-sm flex-shrink-0 relative">
              <img src={track.cover} alt={track.title} className="w-full h-full object-cover" />
              {isPlaying && (
                <div className="absolute inset-0 bg-primary/30 flex items-center justify-center gap-0.5 px-2">
                  <div className="w-1 bg-white rounded-full wave-bar" />
                  <div className="w-1 bg-white rounded-full wave-bar" />
                  <div className="w-1 bg-white rounded-full wave-bar" />
                  <div className="w-1 bg-white rounded-full wave-bar" />
                </div>
              )}
            </div>
            <div className="truncate">
              <h4 className="font-label-md text-sm font-bold text-on-surface truncate">
                {track.title}
              </h4>
              <p className="text-xs text-on-surface-variant truncate">{track.subtitle}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={handlePrevTrack}
                className="p-2 text-on-surface-variant hover:text-primary transition-colors hover:scale-110"
                title="Previous Track"
              >
                <SkipBack size={18} />
              </button>

              <button
                onClick={onPlayPause}
                className="w-11 h-11 rounded-full bg-primary-container text-white flex items-center justify-center shadow-ambient hover:scale-105 active:scale-95 transition-all"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
              </button>

              <button
                onClick={handleNextTrack}
                className="p-2 text-on-surface-variant hover:text-primary transition-colors hover:scale-110"
                title="Next Track"
              >
                <SkipForward size={18} />
              </button>
            </div>
            <div className="text-[11px] text-on-surface-variant font-medium hidden sm:block mt-1">
              {formatTime(progress)} / {track.formattedDuration}
            </div>
          </div>

          {/* Volume & Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Heart Favorite */}
            <button
              onClick={handleToggleFavorite}
              className={`p-2 rounded-full transition-colors ${
                isFavorite
                  ? 'text-error bg-error-container/30'
                  : 'text-on-surface-variant hover:text-error hover:bg-surface-container'
              }`}
              title={isFavorite ? 'Remove from Saved' : 'Save Track'}
            >
              <Heart size={18} className={isFavorite ? 'fill-error' : ''} />
            </button>

            {/* Volume */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 h-1.5 bg-surface-container rounded-lg cursor-pointer"
              />
            </div>

            {/* Close */}
            <button
              onClick={onClosePlayer}
              className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-colors"
              title="Close Player"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
