import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Heart, MessageCircle, Bookmark, Plus, Sparkles, BookOpen, Share2, User, X, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMMUNITY_POSTS } from '../utils/mockData';

const ARTICLES = [
  {
    id: 'a1',
    title: 'The Science of Indian Classical Ragas in Cortisol Regulation',
    category: 'Sound Therapy',
    readTime: '4 min read',
    cover: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
    snippet: 'How specific micro-intervals in Raga Yaman and Bhairav stimulate alpha brain waves and activate the parasympathetic nervous system.'
  },
  {
    id: 'a2',
    title: 'Navigating Academic & Career Burnout with Gentle Habits',
    category: 'Mental Balance',
    readTime: '6 min read',
    cover: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80',
    snippet: 'Practical cognitive micro-habits to reclaim your joy without feeling guilty about taking vital rest.'
  },
  {
    id: 'a3',
    title: 'Restorative Sleep Hygiene: Retuning Your Evening Routine',
    category: 'Sleep Science',
    readTime: '5 min read',
    cover: 'https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&w=600&q=80',
    snippet: 'Simple light dimming, acoustic frequencies, and digital boundary strategies for deeper REM sleep.'
  }
];

export default function ResourcesCommunityPage({ onNavigate, onPlayTrack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [posts, setPosts] = useState(COMMUNITY_POSTS);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTag, setNewPostTag] = useState('Mindfulness');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [readingArticle, setReadingArticle] = useState(null);

  const tags = ['All', 'Mindfulness', 'Student Life', 'Sleep Hygiene', 'Therapy', 'Gratitude'];

  const filteredPosts = posts.filter((p) => {
    if (selectedTag !== 'All' && p.tag !== selectedTag) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q);
    }
    return true;
  });

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1, likedByUser: !p.likedByUser } : p))
    );
  };

  const handleBookmark = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, bookmarked: !p.bookmarked } : p))
    );
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost = {
      id: 'p-' + Date.now(),
      author: isAnonymous ? 'Peaceful Seeker' : 'You (Member)',
      badge: isAnonymous ? 'Anonymous' : 'Member',
      avatar: isAnonymous
        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      timeAgo: 'Just now',
      tag: newPostTag,
      title: newPostTitle.trim(),
      content: newPostContent.trim(),
      likes: 1,
      comments: 0,
      bookmarked: false
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setIsShareModalOpen(false);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#39B77A', '#93F3BC', '#006D42']
    });
  };

  return (
    <main className="flex-grow pt-28 pb-section px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full space-y-12">
      {/* Header & Search Bar */}
      <header className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7F6ED] text-primary text-xs font-semibold">
          <BookOpen size={14} />
          <span>Curated Wellness & Peer Support</span>
        </div>
        <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface">
          Explore Resources & Community
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant">
          Discover mindful articles, science-backed guidance, and supportive peer reflections designed for mental flourishing.
        </p>

        {/* Live Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 max-w-2xl mx-auto">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, and community stories..."
              className="w-full bg-[#E7F6ED] border-2 border-transparent focus:border-primary rounded-2xl pl-11 pr-4 py-3.5 text-sm text-on-surface outline-none transition-all"
            />
          </div>
          <button
            onClick={() => setIsShareModalOpen(true)}
            className="bg-primary-container text-white px-6 py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary shadow-ambient hover:scale-105 active:scale-95 transition-all flex-shrink-0"
          >
            <Plus size={16} />
            <span>Share Story</span>
          </button>
        </div>
      </header>

      {/* Featured Insights & Articles */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-md text-2xl font-bold text-on-surface">
            Mindful Knowledge
          </h3>
          <span className="text-xs text-primary font-bold">Updated Weekly</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((art) => (
            <div
              key={art.id}
              onClick={() => setReadingArticle(art)}
              className="bento-card p-5 border border-surface-container flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="aspect-video rounded-2xl overflow-hidden mb-4 shadow-sm relative">
                  <img
                    src={art.cover}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-primary text-[10px] font-bold">
                    {art.category}
                  </span>
                </div>
                <h4 className="font-bold text-base text-on-surface group-hover:text-primary transition-colors leading-snug">
                  {art.title}
                </h4>
                <p className="text-xs text-on-surface-variant mt-2 line-clamp-2 leading-relaxed">
                  {art.snippet}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-surface-container flex items-center justify-between text-xs text-on-surface-variant font-medium">
                <span>{art.readTime}</span>
                <span className="text-primary font-bold group-hover:translate-x-1 transition-transform">
                  Read Article →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Feed Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-headline-md text-2xl font-bold text-on-surface">
              Community Reflections & Wins
            </h3>
            <p className="text-xs text-on-surface-variant">Real experiences from students, seekers, and peers</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedTag === t
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bento-card p-6 sm:p-7 border border-surface-container"
            >
              {/* Post Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-10 h-10 rounded-full object-cover shadow-sm"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-on-surface">{post.author}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E7F6ED] text-primary font-semibold">
                        {post.badge}
                      </span>
                    </div>
                    <span className="text-[11px] text-on-surface-variant">{post.timeAgo}</span>
                  </div>
                </div>

                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-surface-container text-primary">
                  #{post.tag}
                </span>
              </div>

              {/* Post Content */}
              <h4 className="font-bold text-base sm:text-lg text-on-surface mb-2">
                {post.title}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {post.content}
              </p>

              {/* Post Footer Actions */}
              <div className="mt-5 pt-4 border-t border-surface-container flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-error transition-colors"
                  >
                    <Heart size={16} className={post.likedByUser ? 'fill-error text-error' : ''} />
                    <span>{post.likes} Helpful</span>
                  </button>

                  <button
                    onClick={() => alert(`💬 Comment box opened for: "${post.title}"`)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
                  >
                    <MessageCircle size={16} />
                    <span>{post.comments} Comments</span>
                  </button>
                </div>

                <button
                  onClick={() => handleBookmark(post.id)}
                  className={`p-2 rounded-full transition-colors ${
                    post.bookmarked
                      ? 'text-primary bg-primary/10'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                  title="Bookmark story"
                >
                  <Bookmark size={16} className={post.bookmarked ? 'fill-primary' : ''} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Share Story Modal */}
      <AnimatePresence>
        {isShareModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsShareModalOpen(false)}
              className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-surface-container"
            >
              <button
                onClick={() => setIsShareModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-container text-on-surface-variant"
              >
                <X size={20} />
              </button>

              <h3 className="font-headline-md text-2xl font-bold text-on-surface mb-1">
                Share with the Community
              </h3>
              <p className="text-xs text-on-surface-variant mb-6">
                Your vulnerability and mindfulness can be someone else's beacon of hope.
              </p>

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    Tag / Category
                  </label>
                  <select
                    value={newPostTag}
                    onChange={(e) => setNewPostTag(e.target.value)}
                    className="w-full bg-[#E7F6ED] border-none rounded-xl p-3 text-sm text-on-surface outline-none"
                  >
                    <option value="Mindfulness">Mindfulness</option>
                    <option value="Student Life">Student Life</option>
                    <option value="Sleep Hygiene">Sleep Hygiene</option>
                    <option value="Therapy">Therapy</option>
                    <option value="Gratitude">Gratitude</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    Title of your reflection
                  </label>
                  <input
                    type="text"
                    required
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="e.g. Taking 10 minutes to breathe before studying today..."
                    className="w-full bg-[#E7F6ED] border-none rounded-xl p-3 text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1">
                    Your reflection or tip
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Share what worked, how you felt, or words of encouragement..."
                    className="w-full bg-[#E7F6ED] border-none rounded-xl p-3 text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="anon"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded text-primary focus:ring-primary"
                  />
                  <label htmlFor="anon" className="text-xs text-on-surface-variant cursor-pointer">
                    Post anonymously as "Peaceful Seeker"
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-primary-container hover:bg-primary text-white font-semibold text-sm transition-all shadow-ambient mt-2"
                >
                  Publish Story
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Article Reading Modal */}
      <AnimatePresence>
        {readingArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingArticle(null)}
              className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-elevated z-10 border border-surface-container my-8"
            >
              <button
                onClick={() => setReadingArticle(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-container text-on-surface-variant"
              >
                <X size={20} />
              </button>

              <span className="px-3 py-1 rounded-full bg-[#E7F6ED] text-primary text-xs font-bold">
                {readingArticle.category} • {readingArticle.readTime}
              </span>

              <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface mt-3 mb-4">
                {readingArticle.title}
              </h2>

              <img
                src={readingArticle.cover}
                alt={readingArticle.title}
                className="w-full h-56 object-cover rounded-2xl mb-6 shadow-sm"
              />

              <div className="space-y-4 text-sm sm:text-base text-on-surface leading-relaxed">
                <p>
                  Modern neuro-acoustics confirm what ancient contemplative traditions practiced for millennia: sound waves directly modulate the autonomic nervous system.
                </p>
                <p>
                  When listening to meditative frequencies such as Raga Yaman or 432Hz binaural tones, heart rate variability increases and amygdala reactivity softens. This provides an immediate physiological brake on cortisol secretion.
                </p>
                <p className="bg-[#F0FAF4] p-4 rounded-2xl border-l-4 border-primary italic">
                  "By taking just 5 to 10 minutes of intentional listening daily, the brain builds stronger baseline neural pathways for calm and recovery."
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-surface-container flex justify-between items-center">
                <span className="text-xs text-on-surface-variant">ZenMitra Editorial Team</span>
                <button
                  onClick={() => {
                    setReadingArticle(null);
                    onNavigate('music');
                  }}
                  className="py-2.5 px-5 bg-primary-container hover:bg-primary text-white text-xs font-bold rounded-2xl shadow-ambient"
                >
                  Listen to Soundscapes →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
