export const SOUND_TRACKS = [
  {
    id: 'evening-calm',
    title: 'Evening Calm',
    subtitle: 'Raga Yaman • Indian Classical Therapy',
    category: 'Ragas',
    duration: 360,
    formattedDuration: '6:00',
    cover: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
    description: 'Promotes deep emotional release, serenity and dissolves evening anxiety through centuries-old therapeutic frequencies.',
    benefits: ['Stress reduction', 'Anxiety soothing', 'Heart rate balance']
  },
  {
    id: 'morning-focus',
    title: 'Morning Awakening',
    subtitle: 'Raga Bhairav • Energy & Mind Clarity',
    category: 'Focus',
    duration: 300,
    formattedDuration: '5:00',
    cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
    description: 'Awaken the mind gently with early dawn frequencies designed to reduce morning fog and boost cognitive focus.',
    benefits: ['Clear focus', 'Morning energy', 'Mood elevation']
  },
  {
    id: 'deep-sleep',
    title: 'Deep Rest 432Hz',
    subtitle: 'Delta Waves • Restorative Sleep',
    category: 'Sleep',
    duration: 480,
    formattedDuration: '8:00',
    cover: 'https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&w=600&q=80',
    description: '432Hz harmonic base with 4Hz binaural delta beats that guide brain activity toward slow-wave restorative sleep.',
    benefits: ['Fall asleep faster', 'REM sleep support', 'Physical relaxation']
  },
  {
    id: 'monsoon-rain',
    title: 'Monsoon Rain & Leaves',
    subtitle: 'Nature Acoustics • Soothing Pink Noise',
    category: 'Nature',
    duration: 420,
    formattedDuration: '7:00',
    cover: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=600&q=80',
    description: 'Gentle raindrops on lush tropical foliage with calming low-frequency resonance.',
    benefits: ['Tinnitus masking', 'Study focus', 'Calm background']
  },
  {
    id: 'tibetan-singing-bowl',
    title: 'Tibetan Singing Bowl',
    subtitle: 'Resonance Healing • Chakra Alignment',
    category: 'Meditation',
    duration: 360,
    formattedDuration: '6:00',
    cover: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80',
    description: 'Harmonic overtone vibrations from handcrafted bronze singing bowls for meditation and centering.',
    benefits: ['Mindfulness depth', 'Mental reset', 'Vibrational calm']
  },
  {
    id: 'ocean-waves',
    title: 'Coastal Breaths',
    subtitle: 'Ebb & Flow • Ocean Ambient',
    category: 'Nature',
    duration: 450,
    formattedDuration: '7:30',
    cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    description: 'Rhythmic oceanic tides mirroring the natural human breathing cycle.',
    benefits: ['Breath synchronization', 'Peaceful rhythm', 'Grounding']
  }
];

export const THERAPISTS = [
  {
    id: 'dr-aditi-sharma',
    name: 'Dr. Aditi Sharma, Ph.D.',
    title: 'Licensed Clinical Psychologist',
    experience: '12+ yrs experience',
    rating: 4.95,
    reviewsCount: 142,
    specialties: ['Anxiety', 'Stress', 'Relationships'],
    languages: ['en', 'hi'],
    languageLabels: ['English', 'Hindi'],
    availability: 'today',
    availabilityLabel: 'Available Today',
    price: '₹1,500 / $25',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Specializing in Mindfulness-based Cognitive Behavioral Therapy (CBT) and anxiety disorders. Dedicated to creating an open, welcoming environment.',
    modes: ['Video Call', 'Audio Call', 'Chat'],
    slots: ['10:00 AM', '02:30 PM', '05:00 PM', '07:30 PM']
  },
  {
    id: 'dr-rohit-mehta',
    name: 'Dr. Rohit Mehta, MD',
    title: 'Consultant Psychiatrist & Therapist',
    experience: '15+ yrs experience',
    rating: 4.9,
    reviewsCount: 188,
    specialties: ['Depression', 'Stress', 'Career'],
    languages: ['en', 'hi'],
    languageLabels: ['English', 'Hindi'],
    availability: 'today',
    availabilityLabel: 'Available Today',
    price: '₹1,800 / $30',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    bio: 'Compassionate approach combining psychological support, lifestyle balance, and evidence-backed therapy methods.',
    modes: ['Video Call', 'Audio Call'],
    slots: ['11:30 AM', '03:00 PM', '06:15 PM']
  },
  {
    id: 'sarah-jenkins',
    name: 'Sarah Jenkins, LPC',
    title: 'Mindfulness & Trauma Specialist',
    experience: '8+ yrs experience',
    rating: 4.88,
    reviewsCount: 96,
    specialties: ['Anxiety', 'Relationships', 'Mindfulness'],
    languages: ['en', 'es'],
    languageLabels: ['English', 'Spanish'],
    availability: 'tomorrow',
    availabilityLabel: 'Available Tomorrow',
    price: '₹1,400 / $22',
    avatar: 'https://images.unsplash.com/photo-1594824813627-7e61a6c429e7?auto=format&fit=crop&w=400&q=80',
    bio: 'Helping individuals navigate life transitions, emotional burnout, and self-compassion practices.',
    modes: ['Video Call', 'Chat'],
    slots: ['09:00 AM', '01:00 PM', '04:30 PM']
  },
  {
    id: 'dr-emilie-dupont',
    name: 'Dr. Emilie Dupont',
    title: 'Cognitive Behavioral Counselor',
    experience: '10+ yrs experience',
    rating: 4.92,
    reviewsCount: 110,
    specialties: ['Stress', 'Depression', 'Work-Life Balance'],
    languages: ['en', 'fr'],
    languageLabels: ['English', 'French'],
    availability: 'this_week',
    availabilityLabel: 'This Week',
    price: '₹1,600 / $28',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    bio: 'Fluent in English and French. Expert in pragmatic coping strategies for high-stress work environments.',
    modes: ['Video Call', 'Audio Call'],
    slots: ['02:00 PM', '05:30 PM']
  }
];

export const VIDEO_RESOURCES = [
  {
    id: 'v1',
    title: '5-Minute Morning Grounding & Breath',
    instructor: 'Aarav Nair • Mindfulness Guide',
    duration: '5 mins',
    category: 'Meditation',
    tags: ['Morning', 'Breathing', 'Calm'],
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
    views: '14.2K',
    description: 'Start your morning with simple rhythmic breathing to calm the nervous system and center your attention before the day starts.'
  },
  {
    id: 'v2',
    title: 'Quick Reset for Academic & Work Anxiety',
    instructor: 'Dr. Aditi Sharma',
    duration: '8 mins',
    category: 'Anxiety',
    tags: ['Anxiety', 'Stress', 'Students'],
    thumbnail: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
    views: '28.9K',
    description: 'Guided progressive muscle relaxation and thought reframing for moments when overwhelm spikes.'
  },
  {
    id: 'v3',
    title: 'Deep Unwind Yoga Nidra for Sleep',
    instructor: 'Priya Sundaram • Sleep Wellness',
    duration: '15 mins',
    category: 'Sleep',
    tags: ['Sleep', 'Yoga Nidra', 'Rest'],
    thumbnail: 'https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&w=600&q=80',
    views: '42.1K',
    description: 'A gentle psychic sleep meditation to release accumulated physical tension and quiet a racing mind.'
  },
  {
    id: 'v4',
    title: 'Sound Immersion: Raga Yaman Meditation',
    instructor: 'Pandit Harsh Vardhan',
    duration: '10 mins',
    category: 'Meditation',
    tags: ['Indian Classical', 'Music Therapy', 'Peace'],
    thumbnail: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&q=80',
    views: '19.5K',
    description: 'Experience the therapeutic resonance of acoustic sitar and flute specifically tuned to promote peace.'
  },
  {
    id: 'v5',
    title: 'Overcoming Procrastination & Mind Chaos',
    instructor: 'Marcus Vance • Focus Coach',
    duration: '12 mins',
    category: 'Focus',
    tags: ['Focus', 'Productivity', 'Clarity'],
    thumbnail: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80',
    views: '31.0K',
    description: 'Pragmatic, gentle micro-step frameworks to move out of freeze state and regain creative momentum.'
  },
  {
    id: 'v6',
    title: 'Box Breathing for Stress Spikes (4-4-4-4)',
    instructor: 'ZenMitra Wellness Team',
    duration: '4 mins',
    category: 'Stress',
    tags: ['Box Breathing', 'Instant Calm'],
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    views: '56.7K',
    description: 'Navy SEAL-tested regulation technique to activate the parasympathetic nervous system within 3 minutes.'
  }
];

export const COMMUNITY_POSTS = [
  {
    id: 'p1',
    author: 'Aarohi S.',
    badge: 'Member',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    timeAgo: '2 hours ago',
    tag: 'Mindfulness',
    title: 'Small win today: 5 minutes of mindful breathing before my exams helped so much!',
    content: 'Normally my heart races before walking into the examination hall. Today I listened to Raga Yaman on ZenMitra for 5 minutes in the courtyard. The clarity and calmness stayed with me the entire test.',
    likes: 42,
    comments: 9,
    bookmarked: false
  },
  {
    id: 'p2',
    author: 'Karan M.',
    badge: 'Peer Supporter',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    timeAgo: '5 hours ago',
    tag: 'Student Life',
    title: 'Reminder: It is completely okay to pause when you feel overwhelmed.',
    content: 'We often put immense pressure on ourselves to be productive every single hour. Taking 15 minutes to do nothing is not lost time; it is maintenance for your soul.',
    likes: 88,
    comments: 14,
    bookmarked: true
  },
  {
    id: 'p3',
    author: 'Pooja K.',
    badge: 'Member',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    timeAgo: '1 day ago',
    tag: 'Sleep Hygiene',
    title: 'Replacing late-night doomscrolling with the 432Hz Soundscapes changed my sleep.',
    content: 'My sleep score went from 58 to 86 in two weeks. Turning off notifications and putting on the Delta Waves timer worked wonders.',
    likes: 65,
    comments: 11,
    bookmarked: false
  }
];

export const EMERGENCY_HELPLINES = {
  in: {
    country: 'India',
    flag: '🇮🇳',
    helplines: [
      {
        name: 'Tele-MANAS (Govt of India)',
        desc: '24/7 Toll-free mental health support across all Indian languages.',
        number: '14416',
        dialNumber: 'tel:14416',
        available: '24/7 • Free & Confidential',
        type: 'call'
      },
      {
        name: 'Vandrevala Foundation',
        desc: 'Free 24/7 mental health counseling and crisis intervention.',
        number: '+91 9999 666 555',
        dialNumber: 'tel:+919999666555',
        available: '24/7 • Multilingual',
        type: 'call'
      },
      {
        name: 'KIRAN National Helpline',
        desc: 'Govt helpline for early screening, first aid, psychological support.',
        number: '1800-599-0019',
        dialNumber: 'tel:18005990019',
        available: '24/7 • 13 Languages',
        type: 'call'
      },
      {
        name: 'Emergency Police / Medical Services',
        desc: 'Direct nationwide emergency response.',
        number: '112',
        dialNumber: 'tel:112',
        available: 'Immediate Emergency',
        type: 'call'
      }
    ]
  },
  us: {
    country: 'United States',
    flag: '🇺🇸',
    helplines: [
      {
        name: 'National Suicide & Crisis Lifeline',
        desc: '24/7 free and confidential support for people in distress.',
        number: '988',
        dialNumber: 'tel:988',
        available: '24/7 • Call or Text',
        type: 'call'
      },
      {
        name: 'Crisis Text Line',
        desc: 'Text with a trained crisis counselor anytime, anywhere.',
        number: 'Text HOME to 741741',
        dialNumber: 'sms:741741?body=HOME',
        available: '24/7 • Free Text',
        type: 'sms'
      },
      {
        name: 'Veterans Crisis Line',
        desc: 'Dedicated support for military veterans and family.',
        number: '988 (Press 1)',
        dialNumber: 'tel:988',
        available: '24/7 Confidential',
        type: 'call'
      },
      {
        name: 'The Trevor Project (LGBTQ Youth)',
        desc: 'Crisis intervention and suicide prevention for LGBTQ youth.',
        number: '1-866-488-7386',
        dialNumber: 'tel:18664887386',
        available: '24/7 • Call or Text',
        type: 'call'
      }
    ]
  },
  uk: {
    country: 'United Kingdom',
    flag: '🇬🇧',
    helplines: [
      {
        name: 'Samaritans UK',
        desc: 'Confidential emotional support for anyone in distress.',
        number: '116 123',
        dialNumber: 'tel:116123',
        available: '24/7 • Free to call',
        type: 'call'
      },
      {
        name: 'NHS Urgent Mental Health',
        desc: 'Direct assessment and advice from NHS mental health teams.',
        number: '111',
        dialNumber: 'tel:111',
        available: '24/7 Service',
        type: 'call'
      },
      {
        name: 'SHOUT Crisis Text Line',
        desc: 'Free, confidential, 24/7 text support.',
        number: 'Text SHOUT to 85258',
        dialNumber: 'sms:85258?body=SHOUT',
        available: '24/7 Text Support',
        type: 'sms'
      }
    ]
  },
  ca: {
    country: 'Canada',
    flag: '🇨🇦',
    helplines: [
      {
        name: 'Suicide Crisis Helpline',
        desc: 'Nationwide bilingual 24/7 crisis service.',
        number: '988',
        dialNumber: 'tel:988',
        available: '24/7 • Call or Text',
        type: 'call'
      },
      {
        name: 'Kids Help Phone',
        desc: 'E-mental health service for young people.',
        number: '1-800-668-6868',
        dialNumber: 'tel:18006686868',
        available: '24/7 • All Ages',
        type: 'call'
      }
    ]
  }
};
