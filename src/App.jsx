import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AudioPlayerBar from './components/AudioPlayerBar';
import AuthModal from './components/AuthModal';
import LanguageModal from './components/LanguageModal';

// Pages
import HomePage from './pages/HomePage';
import MoodTrackerPage from './pages/MoodTrackerPage';
import MusicTherapyPage from './pages/MusicTherapyPage';
import ProfessionalSessionsPage from './pages/ProfessionalSessionsPage';
import AISupportPage from './pages/AISupportPage';
import ResourcesCommunityPage from './pages/ResourcesCommunityPage';
import VideoResourcesPage from './pages/VideoResourcesPage';
import EmergencySupportPage from './pages/EmergencySupportPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

// Audio Engine & Mock Data
import { soundEngine } from './utils/audioEngine';
import { SOUND_TRACKS } from './utils/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentTrack, setCurrentTrack] = useState(SOUND_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayerBar, setShowPlayerBar] = useState(false);

  // Auth & Language Modals
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [currentUser, setCurrentUser] = useState(null);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');

  // Route Scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Audio Playback Handlers
  const handlePlayTrack = (track) => {
    const trackToPlay = track || currentTrack || SOUND_TRACKS[0];
    setCurrentTrack(trackToPlay);
    setIsPlaying(true);
    setShowPlayerBar(true);
    soundEngine.playTrack(trackToPlay.id);
  };

  const handlePauseTrack = () => {
    setIsPlaying(false);
    soundEngine.stopAll();
  };

  const handleTogglePlayPause = () => {
    if (isPlaying) {
      handlePauseTrack();
    } else {
      handlePlayTrack(currentTrack);
    }
  };

  const handleTrackChange = (newTrack) => {
    setCurrentTrack(newTrack);
    if (isPlaying) {
      soundEngine.playTrack(newTrack.id);
    }
  };

  const handleClosePlayer = () => {
    handlePauseTrack();
    setShowPlayerBar(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onNavigate={(tab) => setActiveTab(tab)}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setIsAuthOpen(true);
        }}
        onOpenLanguage={() => setIsLanguageOpen(true)}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
      />

      {/* Main Routed Page with Fluid Animation */}
      <div className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex-grow flex flex-col"
          >
            {activeTab === 'home' && (
              <HomePage
                onNavigate={setActiveTab}
                onPlayTrack={handlePlayTrack}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onQuickMoodSelect={(score, label) => {
                  setActiveTab('mood');
                }}
              />
            )}

            {activeTab === 'mood' && (
              <MoodTrackerPage onNavigate={setActiveTab} />
            )}

            {activeTab === 'music' && (
              <MusicTherapyPage
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onPlayTrack={handlePlayTrack}
                onPauseTrack={handlePauseTrack}
              />
            )}

            {activeTab === 'sessions' && (
              <ProfessionalSessionsPage onNavigate={setActiveTab} />
            )}

            {activeTab === 'ai-support' && (
              <AISupportPage
                onNavigate={setActiveTab}
                onPlayTrack={handlePlayTrack}
              />
            )}

            {activeTab === 'resources' && (
              <ResourcesCommunityPage
                onNavigate={setActiveTab}
                onPlayTrack={handlePlayTrack}
              />
            )}

            {activeTab === 'videos' && (
              <VideoResourcesPage onNavigate={setActiveTab} />
            )}

            {activeTab === 'emergency' && (
              <EmergencySupportPage onNavigate={setActiveTab} />
            )}

            {activeTab === 'admin' && (
              <AdminDashboardPage onNavigate={setActiveTab} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Persistent Audio Player Bar */}
      <AnimatePresence>
        {showPlayerBar && (
          <AudioPlayerBar
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayPause={handleTogglePlayPause}
            onTrackChange={handleTrackChange}
            onClosePlayer={handleClosePlayer}
          />
        )}
      </AnimatePresence>

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />

      {/* Global Language Modal */}
      <LanguageModal
        isOpen={isLanguageOpen}
        onClose={() => setIsLanguageOpen(false)}
        currentLang={currentLang}
        onSelectLang={(code) => setCurrentLang(code)}
      />
    </div>
  );
}
