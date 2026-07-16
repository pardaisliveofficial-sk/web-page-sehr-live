import React, { useState } from 'react';
import { Radio, Users, Swords, Gift, Landmark, Coins, HeartHandshake, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutProps {
  isDark: boolean;
  onOpenNotify: () => void;
}

export default function About({ isDark, onOpenNotify }: AboutProps) {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      title: 'Go Live',
      description: 'Stream directly in full HD with ultra-low latency. Add custom face filters, background music, or screen effects to show your talents to a growing global community.',
      icon: Radio,
      badge: 'Talent Spotlight',
      color: 'from-orange-500 to-amber-500',
      accentText: 'Go live instantly with a single tap.'
    },
    {
      title: 'Watch Live',
      description: 'Discover thousands of talented vocalists, gamers, dancers, and chat-hosts from around the world. Filter by interest or region to find your perfect stream.',
      icon: Users,
      badge: 'Endless Discovery',
      color: 'from-amber-500 to-yellow-500',
      accentText: 'Support and chat with streams in real-time.'
    },
    {
      title: 'Meet New Friends',
      description: 'Establish deep relationships through mutual interest chat rooms, public voice pods, or interactive direct messaging. Safe and verified connections.',
      icon: HeartHandshake,
      badge: 'Social Circle',
      color: 'from-pink-500 to-rose-500',
      accentText: 'Build a family and share special milestones.'
    },
    {
      title: 'Join PK Battles',
      description: 'Inject massive energy into your room with real-time Host vs Host contests. Work together with your fans to raise battle points and defeat opponents.',
      icon: Swords,
      badge: 'High Octane Action',
      color: 'from-red-500 to-orange-500',
      accentText: 'Win PK leagues and claim exclusive rewards.'
    },
    {
      title: 'Send Gifts',
      description: 'Express your appreciation and standing by sending gorgeous animated virtual gifts. Epic gifts paint the entire screen with magnificent visual spectacles.',
      icon: Gift,
      badge: 'Visual Celebration',
      color: 'from-yellow-400 to-amber-600',
      accentText: 'Collect rare virtual items and badges.'
    },
    {
      title: 'Earn Rewards',
      description: 'Cash-out virtual coins earned from stream gifts straight to your local bank account. Leverage leaderboard rankings to secure weekly cash bonuses.',
      icon: Coins,
      badge: 'Stream & Earn',
      color: 'from-emerald-500 to-teal-500',
      accentText: 'Turn your creativity into a lucrative career.'
    },
    {
      title: 'Join Agencies',
      description: 'Collaborate with elite entertainment agencies. Gain dedicated profile promotion, prioritized search listing placement, and exclusive agency bonuses.',
      icon: Landmark,
      badge: 'Elite Partnerships',
      color: 'from-blue-500 to-indigo-500',
      accentText: 'Access training, coaching, and premium events.'
    }
  ];

  return (
    <section id="about" className={`py-20 md:py-28 relative transition-colors duration-300 ${
      isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Decorative Blur Backgrounds */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-0 top-1/2 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h2 className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3">
            About Sehr Live
          </h2>
          <p className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            The Next-Generation Social Entertainment Platform
          </p>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Sehr Live bridges the gap between active entertainment and sustainable streamer monetization. We provide creators and viewers with a high-fidelity space to broadcast, play, bond, and build mutual value.
          </p>
        </div>

        {/* Interactive Tabs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Tab Selector Buttons (Left Panel) */}
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <span className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 block ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Interactive Platform Tour
            </span>
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={pillar.title}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group cursor-pointer ${
                    isActive 
                      ? 'border-orange-500 bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent shadow-md' 
                      : isDark ? 'border-white/5 hover:border-white/10 hover:bg-slate-800/40' : 'border-slate-200 hover:border-slate-300 hover:bg-white'
                  }`}
                  id={`tab-pillar-${idx}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      isActive 
                        ? 'bg-gradient-to-tr from-orange-500 to-amber-400 text-white shadow-md' 
                        : isDark ? 'bg-slate-800 text-slate-400 group-hover:text-white' : 'bg-slate-100 text-slate-500 group-hover:text-slate-900'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`font-display font-bold text-base transition-colors ${
                      isActive 
                        ? 'text-orange-500' 
                        : isDark ? 'text-slate-300 group-hover:text-white' : 'text-slate-700 group-hover:text-slate-950'
                    }`}>
                      {pillar.title}
                    </span>
                  </div>
                  <ArrowUpRight className={`w-4 h-4 transition-transform duration-200 ${
                    isActive ? 'text-orange-500 rotate-45' : 'text-slate-400 group-hover:text-slate-300'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Active Content Panel (Right Panel) */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className={`p-8 md:p-12 rounded-3xl border flex flex-col justify-between h-full relative overflow-hidden ${
                  isDark ? 'bg-slate-950/40 border-white/10' : 'bg-white border-slate-200'
                } glassmorphism shadow-xl`}
              >
                {/* Background decorative sunrise flare */}
                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-bl ${pillars[activeTab].color} opacity-[0.04] blur-3xl pointer-events-none`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-mono font-semibold tracking-wider uppercase bg-orange-500/10 text-orange-500 px-3.5 py-1.5 rounded-full border border-orange-500/20">
                      {pillars[activeTab].badge}
                    </span>
                    <span className={`text-xs font-mono font-medium ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      0{activeTab + 1} / 0{pillars.length}
                    </span>
                  </div>

                  <h3 className="text-3xl font-display font-extrabold mb-5 flex items-center gap-3">
                    <span className={`bg-gradient-to-r ${pillars[activeTab].color} bg-clip-text text-transparent`}>
                      {pillars[activeTab].title}
                    </span>
                  </h3>

                  <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {pillars[activeTab].description}
                  </p>

                  <div className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
                    isDark ? 'bg-slate-900/60 border-white/5' : 'bg-slate-50 border-slate-100'
                  }`}>
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${pillars[activeTab].color} animate-pulse`} />
                    <span className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {pillars[activeTab].accentText}
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-dashed border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className={`text-xs font-sans ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    Ready to see it in action? Download coming soon.
                  </span>
                  <button
                    onClick={onOpenNotify}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-sm bg-orange-500 hover:bg-orange-600 text-white shadow-md cursor-pointer transition-colors"
                    id={`notify-about-${activeTab}`}
                  >
                    Join Beta Team
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
