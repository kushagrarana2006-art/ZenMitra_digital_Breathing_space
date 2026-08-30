import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Globe } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', region: 'Global' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', region: 'India' },
  { code: 'es', name: 'Spanish', native: 'Español', region: 'Spain / LatAm' },
  { code: 'fr', name: 'French', native: 'Français', region: 'France / Canada' },
  { code: 'de', name: 'German', native: 'Deutsch', region: 'Germany' },
  { code: 'ja', name: 'Japanese', native: '日本語', region: 'Japan' },
];

export default function LanguageModal({ isOpen, onClose, currentLang, onSelectLang }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-surface-container"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                <Globe size={22} />
              </div>
              <div>
                <h3 className="font-headline-md text-xl font-bold text-on-surface">Select Language</h3>
                <p className="text-sm text-on-surface-variant">Choose your preferred language</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5 max-h-[60vh] overflow-y-auto pr-1">
            {LANGUAGES.map((lang) => {
              const isSelected = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    onSelectLang(lang.code);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-200 text-left ${
                    isSelected
                      ? 'bg-primary-container/15 border-2 border-primary-container text-primary font-semibold'
                      : 'bg-surface-container-low hover:bg-surface-container text-on-surface border-2 border-transparent'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-base">{lang.native}</div>
                    <div className="text-xs text-on-surface-variant">{lang.name} • {lang.region}</div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-primary-container text-white flex items-center justify-center">
                      <Check size={14} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
