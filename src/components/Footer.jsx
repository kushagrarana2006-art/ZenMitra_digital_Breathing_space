import React from 'react';
import { Heart, Shield, Sparkles } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="w-full py-16 px-4 sm:px-6 md:px-margin-desktop bg-surface-container-low dark:bg-inverse-surface rounded-t-[40px] mt-auto border-t border-surface-container">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              alt="ZenMitra Logo"
              className="h-9 w-9 object-contain rounded-lg"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbIAAwGkSPRiEcMvQtaS9dElJleGDsLS-cYn87wCjT1anvMb6mUmK0lJ-pAQJsFOBlRf8gL4XfhaJjZYR3LP77Dlhnjad7wAkWi3DZ7Lrvvwte9jgevQScpoc7Ruq0tXMTUaBfH0hW8v3e8xcGCf8kyWPFk_jHEKF9bbqpkMTBDarQ62gnnbiA9TUYqRs0YfJJvnXW2fwqpRfB8FvCSgV0NNcOaF16s5wumMf9-cNPF8LZowEHPTt_"
            />
            <span className="font-headline-md text-2xl font-bold text-primary dark:text-primary-fixed">
              ZenMitra
            </span>
          </div>
          <p className="font-body-md text-sm text-on-surface-variant dark:text-outline-variant max-w-xs">
            Your mindful digital breathing space. Dedicated to nurturing mental tranquility, emotional resilience, and holistic calm.
          </p>
          <div className="text-xs text-on-surface-variant flex items-center gap-1.5 pt-2">
            <span>Crafted with</span>
            <Heart size={14} className="text-primary fill-primary" />
            <span>for peaceful minds.</span>
          </div>
        </div>

        {/* Platform Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-sm text-primary font-bold uppercase tracking-wider">
            Platform
          </h4>
          <button
            onClick={() => onNavigate('ai-support')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            AI Wellness Companion
          </button>
          <button
            onClick={() => onNavigate('sessions')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            Professional 1-on-1 Sessions
          </button>
          <button
            onClick={() => onNavigate('music')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            Indian Ragas & Sound Therapy
          </button>
          <button
            onClick={() => onNavigate('mood')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            Daily Mood Tracker & Insights
          </button>
        </div>

        {/* Resources Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-sm text-primary font-bold uppercase tracking-wider">
            Resources
          </h4>
          <button
            onClick={() => onNavigate('resources')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            Community Hub & Stories
          </button>
          <button
            onClick={() => onNavigate('videos')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            Guided Meditation Videos
          </button>
          <button
            onClick={() => onNavigate('admin')}
            className="text-left font-body-md text-sm text-on-surface-variant dark:text-outline-variant hover:text-primary transition-colors"
          >
            Admin Analytics Dashboard
          </button>
        </div>

        {/* Emergency & Privacy */}
        <div className="flex flex-col gap-3">
          <h4 className="font-label-md text-sm text-error font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span className="material-symbols-outlined text-base">emergency_home</span> Crisis Support
          </h4>
          <p className="text-xs text-on-surface-variant">
            If you are in distress or need urgent assistance, free and confidential support is available 24/7.
          </p>
          <button
            onClick={() => onNavigate('emergency')}
            className="text-left font-semibold text-sm text-error hover:underline flex items-center gap-1"
          >
            Emergency Helplines & Grounding →
          </button>
          <div className="pt-2 text-xs text-on-surface-variant">
            © 2026 ZenMitra Inc. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
