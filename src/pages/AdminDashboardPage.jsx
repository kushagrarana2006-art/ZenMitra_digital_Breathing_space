import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Calendar, ShieldCheck, Download, Filter, Sparkles, Clock, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { getStoredBookedSessions } from '../utils/storage';

const INITIAL_SESSIONS = [
  { id: 'BK-892110', client: 'Aarav Patel', therapist: 'Dr. Aditi Sharma', date: 'Today, 02:30 PM', mode: 'Video Call', status: 'Completed', score: '4.8' },
  { id: 'BK-542199', client: 'Meera Sen', therapist: 'Dr. Rohit Mehta', date: 'Today, 05:00 PM', mode: 'Audio Call', status: 'In Progress', score: '4.9' },
  { id: 'BK-109283', client: 'Siddharth Rao', therapist: 'Sarah Jenkins', date: 'Tomorrow, 10:00 AM', mode: 'Video Call', status: 'Upcoming', score: '—' },
  { id: 'BK-771204', client: 'Kavya Nair', therapist: 'Dr. Emilie Dupont', date: 'Tomorrow, 03:30 PM', mode: 'Chat', status: 'Upcoming', score: '—' }
];

export default function AdminDashboardPage({ onNavigate }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [reportExported, setReportExported] = useState(false);
  const storedSessions = getStoredBookedSessions();

  // Combine initial demo sessions with user-created booked sessions!
  const combinedSessions = [
    ...storedSessions.map((s) => ({
      id: s.id,
      client: s.clientName,
      therapist: s.therapistName,
      date: `${s.date}, ${s.time}`,
      mode: s.mode,
      status: s.status,
      score: '5.0'
    })),
    ...INITIAL_SESSIONS
  ];

  const filteredSessions = statusFilter === 'All'
    ? combinedSessions
    : combinedSessions.filter((s) => s.status.toLowerCase() === statusFilter.toLowerCase());

  const handleExportCSV = () => {
    setReportExported(true);
    setTimeout(() => setReportExported(false), 4000);
  };

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full space-y-10">
      {/* Header Bar */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-ambient border border-surface-container">
        <div className="flex items-center gap-4">
          <img
            className="w-14 h-14 rounded-2xl object-cover shadow-sm"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
            alt="Admin Profile"
          />
          <div>
            <span className="text-[10px] uppercase font-bold text-primary tracking-wider block">
              Institution Console
            </span>
            <h1 className="font-headline-md text-2xl font-bold text-on-surface">
              ZenMitra Wellness Analytics
            </h1>
            <p className="text-xs text-on-surface-variant">Real-time patient insights & engagement telemetry</p>
          </div>
        </div>

        <button
          onClick={handleExportCSV}
          className="py-3 px-5 rounded-2xl bg-primary text-white font-semibold text-xs flex items-center gap-2 hover:bg-primary-container shadow-ambient hover:scale-105 active:scale-95 transition-all"
        >
          <Download size={16} />
          <span>{reportExported ? 'Report Exported (CSV) ✓' : 'Export Full Report'}</span>
        </button>
      </header>

      {/* 4 Metric Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Active Wellness Seekers', value: '14,890', change: '+12.4% this mo', icon: Users, bg: 'bg-[#E7F6ED] text-primary' },
          { label: 'Avg Emotional Index', value: '4.2 / 5.0', change: '+0.4 positive shift', icon: TrendingUp, bg: 'bg-secondary-container/40 text-secondary' },
          { label: 'Completed Consultations', value: '1,328', change: '99.2% satisfaction', icon: Calendar, bg: 'bg-tertiary-container/30 text-tertiary' },
          { label: 'Grounding Sessions Done', value: '28,450', change: 'Raga Yaman #1', icon: ShieldCheck, bg: 'bg-primary-container/20 text-primary' },
        ].map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bento-card p-6 border border-surface-container flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-on-surface-variant">{m.label}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${m.bg}`}>
                  <Icon size={18} />
                </div>
              </div>
              <div>
                <div className="font-display-lg text-3xl font-bold text-on-surface mb-1">
                  {m.value}
                </div>
                <span className="text-[11px] font-semibold text-primary flex items-center gap-1">
                  <ArrowUpRight size={12} /> {m.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Analytics Chart & Breakdown Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Weekly Mood Trend Curve (Span 7) */}
        <div className="bento-card md:col-span-7 p-6 sm:p-8 border border-surface-container flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-headline-md text-xl font-bold text-on-surface">
                Platform Mood Trends
              </h3>
              <p className="text-xs text-on-surface-variant">Aggregate student & member wellbeing trajectory</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-[#E7F6ED] text-primary rounded-full">
              Live Feed
            </span>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2">
            {[
              { day: 'Mon', stress: 65, calm: 35 },
              { day: 'Tue', stress: 50, calm: 50 },
              { day: 'Wed', stress: 40, calm: 60 },
              { day: 'Thu', stress: 30, calm: 70 },
              { day: 'Fri', stress: 25, calm: 75 },
              { day: 'Sat', stress: 15, calm: 85 },
              { day: 'Sun', stress: 20, calm: 80 },
            ].map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <div className="w-full max-w-[32px] flex flex-col gap-1 items-center h-full justify-end">
                  <div
                    className="w-full bg-primary-container rounded-t-lg transition-all group-hover:brightness-110"
                    style={{ height: `${d.calm}%` }}
                    title={`Calm: ${d.calm}%`}
                  />
                  <div
                    className="w-full bg-tertiary-container/60 rounded-b-md transition-all group-hover:brightness-110"
                    style={{ height: `${d.stress * 0.4}%` }}
                    title={`Distress: ${d.stress}%`}
                  />
                </div>
                <span className="text-xs font-semibold text-on-surface-variant">{d.day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-surface-container text-xs">
            <div className="flex items-center gap-2 font-medium">
              <span className="w-3 h-3 rounded-full bg-primary-container" />
              <span>Positive Wellbeing Index</span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <span className="w-3 h-3 rounded-full bg-tertiary-container" />
              <span>Academic Stress Spikes</span>
            </div>
          </div>
        </div>

        {/* Therapy Resource Distribution (Span 5) */}
        <div className="bento-card md:col-span-5 p-6 sm:p-8 border border-surface-container flex flex-col justify-between">
          <div>
            <h3 className="font-headline-md text-xl font-bold text-on-surface mb-1">
              Modality Engagement
            </h3>
            <p className="text-xs text-on-surface-variant mb-6">Where users find the most relief</p>

            <div className="space-y-4">
              {[
                { name: 'Ragas & Sound Therapy', pct: 42, color: 'bg-primary' },
                { name: 'AI Mitra Grounding Chat', pct: 28, color: 'bg-secondary' },
                { name: '1-on-1 Therapist Sessions', pct: 18, color: 'bg-tertiary' },
                { name: 'Video Meditation Practices', pct: 12, color: 'bg-primary-container' },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-on-surface">
                    <span>{item.name}</span>
                    <span className="text-primary">{item.pct}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low h-2.5 rounded-full overflow-hidden">
                    <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-surface-container text-xs text-on-surface-variant">
            ⚡ Peak calming engagement occurs between <strong>09:30 PM and 11:45 PM</strong>.
          </div>
        </div>
      </section>

      {/* User Consultations & Appointments Table */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-ambient border border-surface-container space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-headline-md text-xl font-bold text-on-surface">
              Consultation Activity Logs
            </h3>
            <p className="text-xs text-on-surface-variant">Track session milestones and practitioner schedules</p>
          </div>

          <div className="flex bg-[#E7F6ED] p-1 rounded-2xl">
            {['All', 'Completed', 'In Progress', 'Upcoming'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  statusFilter === status
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-surface-container text-on-surface-variant text-xs uppercase tracking-wider">
                <th className="py-3 px-4">Booking Ref</th>
                <th className="py-3 px-4">Client / Seeker</th>
                <th className="py-3 px-4">Practitioner</th>
                <th className="py-3 px-4">Schedule</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {filteredSessions.map((row) => (
                <tr key={row.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-primary">{row.id}</td>
                  <td className="py-3.5 px-4 font-semibold text-on-surface">{row.client}</td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{row.therapist}</td>
                  <td className="py-3.5 px-4 text-on-surface">{row.date}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-xl bg-surface-container text-[11px] font-semibold">
                      {row.mode}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        row.status === 'Completed'
                          ? 'bg-primary-container/20 text-primary'
                          : row.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
