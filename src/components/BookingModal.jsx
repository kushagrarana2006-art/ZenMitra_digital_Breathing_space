import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Video, Phone, MessageSquare, CheckCircle, ShieldCheck, Sparkles, User, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { saveBookedSession } from '../utils/storage';

export default function BookingModal({ isOpen, onClose, therapist, onBookingSuccess }) {
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedMode, setSelectedMode] = useState('Video Call');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  if (!isOpen || !therapist) return null;

  const dates = [
    { label: 'Today', date: 'Aug 30' },
    { label: 'Tomorrow', date: 'Aug 31' },
    { label: 'Monday', date: 'Sep 1' },
    { label: 'Tuesday', date: 'Sep 2' },
  ];

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert('Please select a preferred time slot.');
      return;
    }

    const booking = {
      id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
      therapistId: therapist.id,
      therapistName: therapist.name,
      therapistTitle: therapist.title,
      therapistAvatar: therapist.avatar,
      price: therapist.price,
      date: selectedDate,
      time: selectedSlot,
      mode: selectedMode,
      clientName: clientName || 'Guest Seeker',
      clientEmail: clientEmail || 'user@zenmitra.com',
      notes: notes,
      status: 'Confirmed',
      timestamp: Date.now()
    };

    saveBookedSession(booking);
    setConfirmedBooking(booking);
    setIsConfirmed(true);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#39B77A', '#006D42', '#93F3BC', '#FFDBCB']
    });

    if (onBookingSuccess) onBookingSuccess(booking);
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setConfirmedBooking(null);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleReset}
          className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm"
        />

        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-xl bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-surface-container my-8"
        >
          <button
            onClick={handleReset}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors"
          >
            <X size={20} />
          </button>

          {isConfirmed && confirmedBooking ? (
            /* Confirmation Pass */
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-primary-container/20 text-primary mx-auto flex items-center justify-center mb-4">
                <CheckCircle size={36} />
              </div>
              <h3 className="font-display-lg text-2xl font-bold text-on-surface mb-1">
                Session Confirmed!
              </h3>
              <p className="text-sm text-on-surface-variant mb-6">
                A calendar invitation and secure link have been prepared.
              </p>

              {/* Digital Pass Card */}
              <div className="bg-[#F0FAF4] border-2 border-dashed border-primary/30 rounded-2xl p-5 text-left mb-6 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-primary/10">
                  <img
                    src={therapist.avatar}
                    alt={therapist.name}
                    className="w-12 h-12 rounded-full object-cover shadow-sm"
                  />
                  <div>
                    <h4 className="font-bold text-base text-on-surface">{therapist.name}</h4>
                    <p className="text-xs text-primary font-medium">{therapist.title}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-xs text-on-surface-variant block">Date & Time</span>
                    <span className="font-semibold text-on-surface">{confirmedBooking.date} • {confirmedBooking.time}</span>
                  </div>
                  <div>
                    <span className="text-xs text-on-surface-variant block">Consultation Mode</span>
                    <span className="font-semibold text-on-surface">{confirmedBooking.mode}</span>
                  </div>
                  <div>
                    <span className="text-xs text-on-surface-variant block">Booking Reference</span>
                    <span className="font-mono font-bold text-primary">{confirmedBooking.id}</span>
                  </div>
                  <div>
                    <span className="text-xs text-on-surface-variant block">Amount</span>
                    <span className="font-semibold text-on-surface">{confirmedBooking.price}</span>
                  </div>
                </div>

                <div className="bg-white/80 rounded-xl p-3 text-xs text-on-surface-variant flex items-center gap-2">
                  <ShieldCheck size={16} className="text-primary flex-shrink-0" />
                  <span>100% Encrypted & HIPAA/DPDP Compliant Confidential Space</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    alert(`📅 Calendar invite for session with ${therapist.name} (${confirmedBooking.date} at ${confirmedBooking.time}) has been added!`);
                  }}
                  className="flex-1 py-3 px-4 rounded-2xl bg-surface-container hover:bg-surface-variant font-semibold text-sm text-primary transition-all flex items-center justify-center gap-2"
                >
                  <Calendar size={16} /> Add to Calendar
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 px-4 rounded-2xl bg-primary-container hover:bg-primary font-semibold text-sm text-white transition-all shadow-ambient"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleBook} className="space-y-5">
              {/* Therapist Quick Header */}
              <div className="flex items-center gap-4 pb-4 border-b border-surface-container">
                <img
                  src={therapist.avatar}
                  alt={therapist.name}
                  className="w-14 h-14 rounded-2xl object-cover shadow-sm"
                />
                <div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface">{therapist.name}</h3>
                  <p className="text-xs text-primary font-medium">{therapist.title}</p>
                  <div className="text-xs text-on-surface-variant mt-0.5">
                    ⭐ {therapist.rating} ({therapist.reviewsCount} reviews) • {therapist.price}
                  </div>
                </div>
              </div>

              {/* 1. Date Selection */}
              <div>
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
                  1. Select Date
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {dates.map((d) => {
                    const isSelected = selectedDate === d.label;
                    return (
                      <button
                        type="button"
                        key={d.label}
                        onClick={() => setSelectedDate(d.label)}
                        className={`p-2.5 rounded-2xl text-center transition-all ${
                          isSelected
                            ? 'bg-primary text-white shadow-ambient font-semibold'
                            : 'bg-[#E7F6ED] text-on-surface hover:bg-primary/10'
                        }`}
                      >
                        <div className="text-xs">{d.label}</div>
                        <div className="text-sm font-bold">{d.date}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Slot Selection */}
              <div>
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
                  2. Choose Available Time
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {therapist.slots.map((slot) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                          isSelected
                            ? 'bg-primary-container text-white shadow-sm'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container border border-surface-container'
                        }`}
                      >
                        <Clock size={12} />
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Mode of Consultation */}
              <div>
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-2">
                  3. Consultation Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'Video Call', icon: Video },
                    { id: 'Audio Call', icon: Phone },
                    { id: 'Chat', icon: MessageSquare },
                  ].map((mode) => {
                    const isSelected = selectedMode === mode.id;
                    const Icon = mode.icon;
                    return (
                      <button
                        type="button"
                        key={mode.id}
                        onClick={() => setSelectedMode(mode.id)}
                        className={`p-3 rounded-2xl flex flex-col items-center gap-1.5 transition-all ${
                          isSelected
                            ? 'bg-primary-container/15 border-2 border-primary-container text-primary font-semibold'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container border-2 border-transparent'
                        }`}
                      >
                        <Icon size={18} />
                        <span className="text-xs">{mode.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Client Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Kushagra Rana"
                    className="w-full bg-[#E7F6ED] border-none rounded-xl px-3 py-2 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">Email for Pass</label>
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="kushagra@example.com"
                    className="w-full bg-[#E7F6ED] border-none rounded-xl px-3 py-2 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              {/* 5. Notes */}
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                  What would you like to focus on? (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Dealing with college exam anxiety and sleep issues..."
                  className="w-full bg-[#E7F6ED] border-none rounded-xl p-3 text-sm text-on-surface placeholder:text-outline-variant focus:ring-2 focus:ring-primary outline-none resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-primary-container hover:bg-primary text-white font-semibold text-sm transition-all duration-300 shadow-ambient hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                <Sparkles size={18} />
                Confirm Booking ({therapist.price})
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
