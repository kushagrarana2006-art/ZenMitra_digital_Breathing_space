import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, HeartHandshake, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AuthModal({ isOpen, onClose, initialMode = 'signin', onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'signin' or 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#39B77A', '#93F3BC', '#006D42', '#BD9B8C']
      });

      const user = {
        name: name.trim() || (email.split('@')[0] || 'Zen Explorer'),
        email: email || 'user@zenmitra.com'
      };

      setTimeout(() => {
        setIsSuccess(false);
        if (onAuthSuccess) onAuthSuccess(user);
        onClose();
      }, 1400);
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm"
        />

        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-surface-container overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors"
          >
            <X size={20} />
          </button>

          {isSuccess ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-10 text-center flex flex-col items-center justify-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-primary-container/20 text-primary flex items-center justify-center">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="font-headline-md text-2xl font-bold text-on-surface">
                Welcome to ZenMitra!
              </h3>
              <p className="text-sm text-on-surface-variant max-w-xs">
                Your personal sanctuary of calm and clarity is now ready.
              </p>
            </motion.div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-low text-primary mb-3">
                  <HeartHandshake size={28} />
                </div>
                <h3 className="font-display-lg text-2xl font-bold text-on-surface">
                  {mode === 'signin' ? 'Welcome Back' : 'Start Your Journey'}
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  {mode === 'signin'
                    ? 'Enter your details to access your wellness space'
                    : 'Create your free account for personalized healing'}
                </p>
              </div>

              {/* Mode Switcher */}
              <div className="flex bg-[#E7F6ED] p-1 rounded-2xl mb-6">
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                    mode === 'signin'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                    mode === 'signup'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Get Started
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Maya Patel"
                      className="w-full bg-[#E7F6ED] border-none rounded-2xl px-4 py-3 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#E7F6ED] border-none rounded-2xl px-4 py-3 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 ml-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#E7F6ED] border-none rounded-2xl px-4 py-3 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-2xl bg-primary-container hover:bg-primary text-white font-semibold text-sm transition-all duration-300 shadow-ambient hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles size={16} />
                      {mode === 'signin' ? 'Sign In to ZenMitra' : 'Create My Sanctuary'}
                    </>
                  )}
                </button>
              </form>

              {/* Demo auto-fill */}
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setName('Kushagra Rana');
                    setEmail('kushagra@zenmitra.com');
                    setPassword('zenpeace123');
                  }}
                  className="text-xs text-primary font-medium hover:underline opacity-80"
                >
                  ⚡ Fill with demo credentials
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
