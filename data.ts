import { Feature, Gift, RoadmapItem, FAQItem } from './types';

export const FEATURES: Feature[] = [
  {
    id: 'live-stream',
    title: 'Live Streaming',
    description: 'Broadcast in ultra-low latency HD quality. Show your talent, build your fanbase, and shine under the global spotlight.',
    iconName: 'Tv',
    category: 'core'
  },
  {
    id: 'pk-battles',
    title: 'PK Battles',
    description: 'Challenge other hosts in thrilling real-time face-offs. Boost excitement and rally your team to score winning points.',
    iconName: 'Swords',
    category: 'core'
  },
  {
    id: 'gifts-system',
    title: 'Gifts System',
    description: 'Send and receive gorgeous animated virtual gifts. Convert gifts to premium coins and turn your stream into a lucrative career.',
    iconName: 'Gift',
    category: 'monetization'
  },
  {
    id: 'vip-membership',
    title: 'VIP Membership',
    description: 'Unlock special status, exclusive entrance banners, custom chat bubbles, and premium badge styling to stand out in any room.',
    iconName: 'Crown',
    category: 'monetization'
  },
  {
    id: 'level-system',
    title: 'Level System',
    description: 'Level up your account by active streaming, watching, or gifting. Show off your status with premium visual progression indicators.',
    iconName: 'TrendingUp',
    category: 'utility'
  },
  {
    id: 'host-agency',
    title: 'Host & Agency System',
    description: 'Join elite agencies or start your own. Receive dedicated manager support, professional training, and exclusive monthly salary boosts.',
    iconName: 'Briefcase',
    category: 'community'
  },
  {
    id: 'wallet',
    title: 'Wallet System',
    description: 'Secure financial wallet built directly into your app. Safe, fast, and easy local bank cashouts and coin top-ups.',
    iconName: 'Wallet',
    category: 'monetization'
  },
  {
    id: 'daily-rewards',
    title: 'Daily Rewards',
    description: 'Get free coins, custom room frames, and entry effects simply by logging in, completing missions, and sharing the platform.',
    iconName: 'CalendarDays',
    category: 'utility'
  },
  {
    id: 'family-system',
    title: 'Family System',
    description: 'Create your own family clan with closest friends. Participate in exclusive family PKs, family wars, and claim shared bonuses.',
    iconName: 'Users',
    category: 'community'
  },
  {
    id: 'followers',
    title: 'Followers & Fans',
    description: 'Grow your personalized follower ecosystem. Instantly notify your fans with custom push alerts the moment you go live.',
    iconName: 'Sparkles',
    category: 'community'
  },
  {
    id: 'chat-rooms',
    title: 'Chat Rooms',
    description: 'Join multiplayer public and private chat lobbies. Share media, send audio snippets, and keep the party going off-stream.',
    iconName: 'MessageSquareText',
    category: 'community'
  },
  {
    id: 'voice-rooms',
    title: 'Voice Rooms',
    description: 'Host interactive multi-seat audio podcasts. Bring guests on stage, sing karaoke, or hold casual roundtables without a camera.',
    iconName: 'Mic',
    category: 'core'
  },
  {
    id: 'messaging',
    title: 'Real-time Messaging',
    description: 'Stay connected via encrypted, lightning-fast direct messaging with rich text, custom sticker sets, and typing signals.',
    iconName: 'Send',
    category: 'utility'
  },
  {
    id: 'security',
    title: 'Security & Privacy',
    description: 'Enterprise-grade moderation tools, reporting engines, active blocking, and secure chat filtering to keep everyone safe.',
    iconName: 'ShieldAlert',
    category: 'utility'
  },
  {
    id: 'performance',
    title: 'Fast Performance',
    description: 'Engineered on next-generation edge delivery networks to ensure lag-free audio-video sync even on poor cellular networks.',
    iconName: 'Zap',
    category: 'utility'
  }
];

export const GIFTS: Gift[] = [
  {
    id: 'g-rose',
    name: 'Rose',
    coins: 9,
    icon: '🌹',
    animationType: 'rose',
    rarity: 'common',
    description: 'A beautiful sweet gesture of affection.'
  },
  {
    id: 'g-heart',
    name: 'Heart',
    coins: 99,
    icon: '💝',
    animationType: 'heart',
    rarity: 'common',
    description: 'Shower the host with pure radiant love.'
  },
  {
    id: 'g-crown',
    name: 'Crown',
    coins: 999,
    icon: '👑',
    animationType: 'crown',
    rarity: 'rare',
    description: 'Coronate your favorite creator with royal style.'
  },
  {
    id: 'g-car',
    name: 'Super Car',
    coins: 4999,
    icon: '🏎️',
    animationType: 'car',
    rarity: 'epic',
    description: 'Drift through the room with sleek visual power.'
  },
  {
    id: 'g-yacht',
    name: 'Luxury Yacht',
    coins: 9999,
    icon: '🚢',
    animationType: 'yacht',
    rarity: 'epic',
    description: 'Sail into the high seas of luxury and gifting.'
  },
  {
    id: 'g-castle',
    name: 'Castle',
    coins: 19999,
    icon: '🏰',
    animationType: 'castle',
    rarity: 'legendary',
    description: 'Build an everlasting monument of your support.'
  },
  {
    id: 'g-sunrise',
    name: 'Sehr Sunrise',
    coins: 29999,
    icon: '🌅',
    animationType: 'sunrise',
    rarity: 'legendary',
    description: 'The golden dawn of Sehr Live. Absolute magnificence.'
  },
  {
    id: 'g-universe',
    name: 'Cosmic Universe',
    coins: 49999,
    icon: '🪐',
    animationType: 'universe',
    rarity: 'legendary',
    description: 'A galaxy-shattering display of stellar loyalty.'
  }
];

export const ROADMAP: RoadmapItem[] = [
  {
    id: 'r-android',
    phase: 'Phase 1',
    title: 'Android Beta Build',
    description: 'Developed native Android streaming architecture and deployed internal tester network.',
    status: 'completed',
    date: 'Q1 2026'
  },
  {
    id: 'r-web',
    phase: 'Phase 2',
    title: 'Landing Website Launch',
    description: 'Introducing Sehr Live global showcase website with interactive estimators and gift animations.',
    status: 'completed',
    date: 'Q2 2026'
  },
  {
    id: 'r-agency',
    phase: 'Phase 3',
    title: 'Agency Infrastructure',
    description: 'Building custom agency dashboards, settlement systems, and onboarding elite global agencies.',
    status: 'in-progress',
    date: 'Q3 2026'
  },
  {
    id: 'r-events',
    phase: 'Phase 4',
    title: 'Global Launch & Events',
    description: 'Starting multi-country offline festivals, initial PK leagues, and content-creator bonus campaigns.',
    status: 'in-progress',
    date: 'Q4 2026'
  },
  {
    id: 'r-iphone',
    phase: 'Phase 5',
    title: 'iOS App Deployment',
    description: 'Native App Store compilation featuring custom Swift UI rendering for unmatched visual smoothness.',
    status: 'future',
    date: 'Q1 2027'
  },
  {
    id: 'r-creator',
    phase: 'Phase 6',
    title: 'Creator Accelerator Program',
    description: 'Allocating $1M USD creator pool to support high-fidelity talent, singers, and dynamic hosts.',
    status: 'future',
    date: 'Q2 2027'
  },
  {
    id: 'r-verify',
    phase: 'Phase 7',
    title: 'Official Identity Verification',
    description: 'Integrating instant AI-driven biometric identification and custom verified blue badges.',
    status: 'future',
    date: 'Q3 2027'
  },
  {
    id: 'r-expansion',
    phase: 'Phase 8',
    title: 'International Markets',
    description: 'Localized content moderation hubs and custom localized payment integrations worldwide.',
    status: 'future',
    date: 'Q4 2027'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is Sehr Live?',
    answer: 'Sehr Live is a next-generation social entertainment and live-streaming applet. It serves as a secure, vibrant platform for talented individuals to stream their skills, host voice chats, compete in PK battles, connect with global fans, and generate real income.',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'How can I earn rewards on Sehr Live?',
    answer: 'You can earn real monetary value by receiving virtual animated gifts (like Crowns, Cars, or Castles) from your viewers while going Live. These gifts translate into Coins which are credited to your secure Wallet and can be withdrawn directly to your local bank account.',
    category: 'earning'
  },
  {
    id: 'faq-3',
    question: 'How do I become an official Host?',
    answer: 'Simply download our application, fill out the basic host application under your profile, or join an official Agency. Official hosts enjoy boosted recommendation metrics, active platform support, and priority in live events.',
    category: 'hosting'
  },
  {
    id: 'faq-4',
    question: 'What is the Agency System and how do I join?',
    answer: 'Agencies are official talent organizations inside Sehr Live. Joining an agency grants you professional streaming mentorship, higher visibility, customized rewards, and extra monthly salary bonuses if you meet active-streaming hour goals.',
    category: 'hosting'
  },
  {
    id: 'faq-5',
    question: 'How does the Gift System work?',
    answer: 'Viewers purchase Coins securely through our in-app wallet. They can use these coins to buy and trigger gorgeous, real-time animated gifts for hosts during streams. Legendary and Epic gifts trigger visual full-screen spectacles for everyone in the room!',
    category: 'general'
  },
  {
    id: 'faq-6',
    question: 'Is Sehr Live free to use?',
    answer: 'Yes! Downloading the application, registering, watching live streams, joining public voice rooms, and chatting with friends are 100% free. Optional monetization features include purchasing coins, VIP tiers, or premium badges.',
    category: 'general'
  },
  {
    id: 'faq-7',
    question: 'Is my personal data secure on the platform?',
    answer: 'Security is our core priority. Sehr Live uses end-to-end encryption for private direct messages, strictly moderates livestream feeds, and utilizes highly secure certified payment channels for any banking or wallet transactions.',
    category: 'general'
  }
];
