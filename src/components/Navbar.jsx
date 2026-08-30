import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, AlertTriangle, Menu, X, UserCheck, ShieldAlert, Sparkles } from 'lucide-react';

export default function Navbar({
  activeTab,
  onNavigate,
  onOpenAuth,
  onOpenLanguage,
  currentUser,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'ai-support', label: 'AI Support' },
    { id: 'sessions', label: 'Sessions' },
    { id: 'music', label: 'Music' },
    { id: 'resources', label: 'Resources' },
    { id: 'videos', label: 'Videos' },
    { id: 'mood', label: 'Mood' },
    { id: 'admin', label: 'Admin' },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-40 bg-surface/85 dark:bg-surface-dim/85 backdrop-blur-md shadow-[0_8px_30px_rgba(35,70,50,0.06)] border-b border-surface-container/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left transition-transform hover:scale-105"
        >
          <img
            alt="ZenMitra Logo"
            className="h-10 w-10 object-contain rounded-xl shadow-sm transition-transform group-hover:rotate-6"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbIAAwGkSPRiEcMvQtaS9dElJleGDsLS-cYn87wCjT1anvMb6mUmK0lJ-pAQJsFOBlRf8gL4XfhaJjZYR3LP77Dlhnjad7wAkWi3DZ7Lrvvwte9jgevQScpoc7Ruq0tXMTUaBfH0hW8v3e8xcGCf8kyWPFk_jHEKF9bbqpkMTBDarQ62gnnbiA9TUYqRs0YfJJvnXW2fwqpRfB8FvCSgV0NNcOaF16s5wumMf9-cNPF8LZowEHPTt_"
          />
          <div>
            <span className="font-headline-md text-2xl font-bold text-primary dark:text-primary-fixed tracking-tight">
              ZenMitra
            </span>
            <span className="hidden sm:block text-[10px] uppercase font-bold tracking-widest text-primary/70 -mt-1">
              Digital Breathing Space
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 rounded-full font-body-md text-sm transition-all duration-200 ease-out hover:scale-[1.02] active:scale-95 ${
                  isActive
                    ? 'text-primary font-bold bg-surface-container-low shadow-sm'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container/50'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Selector */}
          <button
            onClick={onOpenLanguage}
            className="p-2.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-colors"
            title="Choose Language"
          >
            <span className="material-symbols-outlined text-[22px]">language</span>
          </button>

          {/* Emergency Crisis Direct Button */}
          <button
            onClick={() => handleNavClick('emergency')}
            className={`p-2.5 rounded-full transition-all duration-300 flex items-center justify-center ${
              activeTab === 'emergency'
                ? 'bg-error text-white shadow-emergency'
                : 'text-error hover:bg-error-container/60'
            }`}
            title="Emergency Support & Crisis Hotline"
          >
            <span className="material-symbols-outlined text-[22px]">emergency_home</span>
          </button>

          {/* User Sign In / Profile */}
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-2 bg-[#F0FAF4] px-3.5 py-1.5 rounded-full border border-primary/20">
              <span className="w-7 h-7 rounded-full bg-primary-container text-white flex items-center justify-center text-xs font-bold">
                {currentUser.name.charAt(0).toUpperCase()}
              </span>
              <span className="text-xs font-semibold text-primary max-w-[100px] truncate">
                {currentUser.name}
              </span>
              <button
                onClick={onLogout}
                className="text-[11px] text-on-surface-variant hover:text-error ml-1 font-medium"
              >
                Exit
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onOpenAuth('signin')}
                className="hidden md:block font-label-md text-sm text-primary bg-[#F0FAF4] px-4 py-2 rounded-full hover:bg-surface-container transition-all hover:scale-105"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="font-label-md text-sm text-white bg-primary-container hover:bg-primary px-4 sm:px-5 py-2.5 rounded-2xl transition-all duration-300 ease-out hover:scale-105 active:scale-95 shadow-ambient flex items-center gap-1.5"
              >
                <Sparkles size={16} />
                <span>Get Started</span>
              </button>
            </>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-2xl text-on-surface-variant hover:bg-surface-container"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-surface-container-lowest border-b border-surface-container px-6 py-4 space-y-2 overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-surface-container">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`p-3 rounded-2xl text-left font-medium text-sm transition-all ${
                    activeTab === item.id
                      ? 'bg-primary-container text-white font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('emergency')}
                className="w-full p-3 rounded-2xl bg-error-container/40 text-error font-bold text-sm flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">emergency_home</span>
                Immediate Crisis Support
              </button>
              {!currentUser && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('signin');
                  }}
                  className="w-full p-3 rounded-2xl bg-[#F0FAF4] text-primary font-bold text-sm text-center"
                >
                  Sign In to ZenMitra
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
