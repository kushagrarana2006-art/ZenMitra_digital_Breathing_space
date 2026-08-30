// LocalStorage storage helpers with fallback and initial seed

const STORAGE_KEYS = {
  MOOD_LOGS: 'zenmitra_mood_logs',
  SAVED_TRACKS: 'zenmitra_saved_tracks',
  BOOKED_SESSIONS: 'zenmitra_booked_sessions',
  COMMUNITY_POSTS: 'zenmitra_community_posts',
  USER_PROFILE: 'zenmitra_user_profile',
  AI_CHAT_HISTORY: 'zenmitra_ai_chat_history',
};

const DEFAULT_MOOD_LOGS = [
  { id: '1', date: 'Mon', score: 2, label: 'Bad', emotion: 'Exhausted', note: 'Heavy workload and late night.', timestamp: Date.now() - 6 * 86400000 },
  { id: '2', date: 'Tue', score: 3, label: 'Okay', emotion: 'Calm', note: 'Decent day, took an afternoon walk.', timestamp: Date.now() - 5 * 86400000 },
  { id: '3', date: 'Wed', score: 4, label: 'Good', emotion: 'Grateful', note: 'Productive study session and good meal.', timestamp: Date.now() - 4 * 86400000 },
  { id: '4', date: 'Thu', score: 5, label: 'Great', emotion: 'Energized', note: 'Listened to Raga Yaman, felt refreshed!', timestamp: Date.now() - 3 * 86400000 },
  { id: '5', date: 'Fri', score: 3, label: 'Okay', emotion: 'Thoughtful', note: 'Friday feeling, relaxed evening.', timestamp: Date.now() - 2 * 86400000 },
  { id: '6', date: 'Sat', score: 4, label: 'Good', emotion: 'Peaceful', note: 'Restful weekend with nature walk.', timestamp: Date.now() - 1 * 86400000 },
  { id: '7', date: 'Sun', score: 4, label: 'Good', emotion: 'Optimistic', note: 'Prepared for the upcoming week.', timestamp: Date.now() }
];

export const getStoredMoodLogs = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MOOD_LOGS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.MOOD_LOGS, JSON.stringify(DEFAULT_MOOD_LOGS));
      return DEFAULT_MOOD_LOGS;
    }
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_MOOD_LOGS;
  }
};

export const saveMoodLog = (newLog) => {
  try {
    const current = getStoredMoodLogs();
    const updated = [...current, newLog];
    localStorage.setItem(STORAGE_KEYS.MOOD_LOGS, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [newLog];
  }
};

export const getStoredBookedSessions = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BOOKED_SESSIONS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveBookedSession = (session) => {
  try {
    const current = getStoredBookedSessions();
    const updated = [session, ...current];
    localStorage.setItem(STORAGE_KEYS.BOOKED_SESSIONS, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [session];
  }
};

export const getStoredSavedTracks = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SAVED_TRACKS);
    return data ? JSON.parse(data) : ['evening-calm'];
  } catch (e) {
    return ['evening-calm'];
  }
};

export const toggleSaveTrack = (trackId) => {
  try {
    const current = getStoredSavedTracks();
    let updated;
    if (current.includes(trackId)) {
      updated = current.filter(id => id !== trackId);
    } else {
      updated = [...current, trackId];
    }
    localStorage.setItem(STORAGE_KEYS.SAVED_TRACKS, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [trackId];
  }
};
