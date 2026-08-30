import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Video, Phone, MessageSquare, Calendar, Filter, Sparkles, UserCheck, Search, Clock, Check } from 'lucide-react';
import { THERAPISTS } from '../utils/mockData';
import BookingModal from '../components/BookingModal';

export default function ProfessionalSessionsPage({ onNavigate }) {
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTherapistForBooking, setSelectedTherapistForBooking] = useState(null);
  const [bookingPassToast, setBookingPassToast] = useState(null);

  const filteredTherapists = THERAPISTS.filter((th) => {
    if (specialtyFilter && !th.specialties.some((s) => s.toLowerCase().includes(specialtyFilter.toLowerCase()))) {
      return false;
    }
    if (availabilityFilter && th.availability !== availabilityFilter) {
      return false;
    }
    if (languageFilter && !th.languages.includes(languageFilter)) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = th.name.toLowerCase().includes(q);
      const matchSpecialty = th.specialties.some((s) => s.toLowerCase().includes(q));
      if (!matchName && !matchSpecialty) return false;
    }
    return true;
  });

  const handleResetFilters = () => {
    setSpecialtyFilter('');
    setAvailabilityFilter('');
    setLanguageFilter('');
    setSearchQuery('');
  };

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full space-y-10">
      {/* Header Section */}
      <header className="text-center md:text-left max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F6ED] text-primary text-xs font-semibold mb-3">
          <UserCheck size={14} />
          <span>Licensed & Verified Practitioners</span>
        </div>
        <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold text-on-background mb-3">
          Find someone you feel comfortable talking to.
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant">
          Our certified psychologists and wellness counselors provide empathetic, evidence-based therapy in a safe, judgment-free space.
        </p>
      </header>

      {/* Filter Bar (Bento style) */}
      <section className="bg-surface-container-lowest ambient-shadow rounded-3xl p-5 sm:p-6 border border-surface-container flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto flex-grow max-w-3xl">
          {/* Specialization */}
          <div className="relative">
            <select
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              className="appearance-none w-full bg-[#E7F6ED] text-on-surface font-body-md text-sm rounded-2xl px-4 py-3 pr-10 focus:ring-2 focus:ring-primary border-none cursor-pointer outline-none transition-all"
            >
              <option value="">All Specializations</option>
              <option value="anxiety">Anxiety</option>
              <option value="depression">Depression</option>
              <option value="relationships">Relationships</option>
              <option value="stress">Stress Management</option>
            </select>
            <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-xl">
              expand_more
            </span>
          </div>

          {/* Availability */}
          <div className="relative">
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="appearance-none w-full bg-[#E7F6ED] text-on-surface font-body-md text-sm rounded-2xl px-4 py-3 pr-10 focus:ring-2 focus:ring-primary border-none cursor-pointer outline-none transition-all"
            >
              <option value="">Any Availability</option>
              <option value="today">Available Today</option>
              <option value="tomorrow">Available Tomorrow</option>
              <option value="this_week">This Week</option>
            </select>
            <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-xl">
              expand_more
            </span>
          </div>

          {/* Language */}
          <div className="relative">
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="appearance-none w-full bg-[#E7F6ED] text-on-surface font-body-md text-sm rounded-2xl px-4 py-3 pr-10 focus:ring-2 focus:ring-primary border-none cursor-pointer outline-none transition-all"
            >
              <option value="">All Languages</option>
              <option value="en">English</option>
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
            <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-xl">
              expand_more
            </span>
          </div>
        </div>

        {/* Reset & Quick Count */}
        <div className="flex items-center justify-between w-full lg:w-auto gap-4">
          <span className="text-xs font-semibold text-on-surface-variant whitespace-nowrap">
            {filteredTherapists.length} practitioners found
          </span>
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 font-label-md text-xs font-bold text-primary bg-[#F0FAF4] px-4 py-2.5 rounded-2xl hover:bg-surface-container transition-all"
          >
            <Filter size={14} /> Reset
          </button>
        </div>
      </section>

      {/* Therapists Catalog Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTherapists.map((therapist) => (
          <motion.div
            key={therapist.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bento-card p-6 sm:p-7 border border-surface-container flex flex-col justify-between hover:shadow-elevated transition-all"
          >
            <div>
              {/* Profile Top Bar */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={therapist.avatar}
                  alt={therapist.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-sm flex-shrink-0"
                />
                <div className="flex-grow">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary bg-[#E7F6ED] px-2.5 py-0.5 rounded-full">
                      <ShieldCheck size={12} /> Verified
                    </span>
                    <span className="font-bold text-base text-primary">
                      {therapist.price}
                    </span>
                  </div>

                  <h3 className="font-headline-md text-lg sm:text-xl font-bold text-on-surface mt-1">
                    {therapist.name}
                  </h3>
                  <p className="text-xs text-primary font-medium">{therapist.title}</p>
                  
                  <div className="flex items-center gap-2 mt-1.5 text-xs text-on-surface-variant">
                    <div className="flex items-center text-amber-500 font-bold">
                      <Star size={13} className="fill-amber-400 mr-0.5" />
                      <span>{therapist.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{therapist.reviewsCount} reviews</span>
                    <span>•</span>
                    <span>{therapist.experience}</span>
                  </div>
                </div>
              </div>

              {/* Bio snippet */}
              <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                {therapist.bio}
              </p>

              {/* Specialties & Languages */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {therapist.specialties.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-xl bg-surface-container-low text-on-surface font-medium"
                  >
                    {s}
                  </span>
                ))}
                {therapist.languageLabels.map((lang) => (
                  <span
                    key={lang}
                    className="text-xs px-2.5 py-1 rounded-xl bg-[#F0FAF4] text-primary font-medium"
                  >
                    🌐 {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions & Next Available Slot */}
            <div className="mt-6 pt-4 border-t border-surface-container flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Clock size={14} />
                <span>Next slot: {therapist.slots[0]}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedTherapistForBooking(therapist)}
                  className="py-2.5 px-5 rounded-2xl bg-primary-container hover:bg-primary text-white font-semibold text-xs sm:text-sm shadow-ambient hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <Calendar size={14} />
                  <span>Book Session</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Booking Modal */}
      {selectedTherapistForBooking && (
        <BookingModal
          isOpen={!!selectedTherapistForBooking}
          therapist={selectedTherapistForBooking}
          onClose={() => setSelectedTherapistForBooking(null)}
          onBookingSuccess={(booking) => {
            setBookingPassToast(`🎉 Appointment booked with ${booking.therapistName} on ${booking.date} at ${booking.time}!`);
            setTimeout(() => setBookingPassToast(null), 5000);
          }}
        />
      )}

      {/* Success Toast */}
      {bookingPassToast && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-6 right-6 bg-primary-container text-white px-5 py-3 rounded-2xl shadow-elevated z-50 text-xs sm:text-sm font-semibold flex items-center gap-2"
        >
          <Sparkles size={16} />
          <span>{bookingPassToast}</span>
        </motion.div>
      )}
    </main>
  );
}
