import React, { useState } from 'react';
import { Play, Sparkles, Smartphone, Bell, Heart, Swords, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  isDark: boolean;
  onOpenNotify: () => void;
}

export default function Hero({ isDark, onOpenNotify }: HeroProps) {
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'stream' | 'pk' | 'voice'>('stream');

  // Comments for the live-stream preview simulation
  const comments = [
    { id: 1, user: 'Alex_Pro', text: 'OMG! Beautiful sunrise vibes! 🌅', color: 'text-amber-400' },
    { id: 2, user: 'Sara_Lee', text: 'Sent you a Crown! Keep rising! 👑', color: 'text-pink-400' },
    { id: 3, user: 'Mark_G', text: 'Hello from Tokyo! Amazing setup!', color: 'text-cyan-400' },
    { id: 4, user: 'Mimi99', text: 'The PK battle is so close! Go go!', color: 'text-orange-400' },
  ];

  return (
    <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-36">
      {/* Background Sunrise Orbs */}
      <div className="absolute top-0 inset-x-0 h-[600px] pointer-events-none overflow-hidden z-0">
        {/* Soft Gold Orb */}
        <div className="absolute top-[-10%] left-[25%] -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-gradient-to-tr from-amber-500/20 to-yellow-400/20 blur-[80px] sm:blur-[120px]" />
        {/* Soft Orange Orb */}
        <div className="absolute top-[5%] left-[55%] -translate-x-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-gradient-to-tr from-orange-500/25 to-rose-400/25 blur-[100px] sm:blur-[140px]" />
        {/* Soft Blue Accent */}
        <div className="absolute top-[20%] left-[40%] -translate-x-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-blue-500/10 blur-[80px] sm:blur-[110px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
            {/* Live Indicator */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center lg:justify-start gap-2.5 mb-6"
            >
              <div className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 border ${
                isDark 
                  ? 'bg-slate-900/80 border-orange-500/30 text-orange-400' 
                  : 'bg-orange-50 border-orange-200 text-orange-600'
              } shadow-sm`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                Sehr Live Social Platform
              </div>
            </motion.div>

            {/* Title / Slogan */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight mb-6 leading-tight sm:leading-none"
            >
              <span className={isDark ? 'text-white' : 'text-slate-900'}>Empower your Voice.</span>
              <br />
              <span className="text-gradient-sunrise">Connect, Stream, Earn.</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`text-lg sm:text-xl font-normal leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0 ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Sehr Live is a next-generation social entertainment universe. Go live in HD, join epic PK battles, meet premium friends, share virtual interactive gifts, and earn rewards easily.
            </motion.p>

            {/* Download and CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              {/* Watch Preview */}
              <button
                onClick={() => setShowPreviewModal(true)}
                className={`w-full sm:w-auto px-7 py-4 rounded-2xl font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-lg hover:-translate-y-0.5 active:translate-y-0 ${
                  isDark 
                    ? 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white shadow-orange-500/20' 
                    : 'bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white shadow-orange-500/10'
                }`}
                id="watch-preview"
              >
                <Play className="w-5 h-5 fill-current" />
                Watch App Preview
              </button>

              {/* Download Buttons / Coming Soon badges */}
              <button
                onClick={onOpenNotify}
                className={`w-full sm:w-auto px-7 py-4 rounded-2xl font-bold flex items-center justify-center gap-2.5 transition-all border cursor-pointer hover:bg-orange-500/5 ${
                  isDark 
                    ? 'border-white/10 text-slate-200 bg-slate-900/60' 
                    : 'border-slate-200 text-slate-700 bg-slate-50'
                }`}
                id="notify-hero"
              >
                <Bell className="w-5 h-5" />
                Get Notified (Coming Soon)
              </button>
            </motion.div>

            {/* Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 mt-10"
            >
              <div className="flex items-center gap-2 text-xs font-mono">
                <Smartphone className="w-4 h-4 text-orange-500" />
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Android: </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-semibold uppercase text-[10px]">Coming Soon</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <Smartphone className="w-4 h-4 text-orange-500" />
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>iPhone: </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-semibold uppercase text-[10px]">Coming Soon</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual: Sleek Phone Mockup showing sunrise animation or streamer mockup */}
          <div className="lg:col-span-5 flex justify-center z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
              className="relative w-[280px] sm:w-[320px] aspect-[9/18.5] rounded-[48px] p-3 shadow-2xl bg-slate-950 border-4 border-slate-800"
            >
              {/* Speaker & Camera Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 rounded-2xl bg-slate-950 z-20 flex items-center justify-center">
                <div className="w-12 h-1 rounded-full bg-slate-800 mr-2" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
              </div>

              {/* Dynamic Screen Area */}
              <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-slate-950">
                {/* Simulated Live Stream Feed - Sunrise Streamer */}
                <div className="absolute inset-0 bg-gradient-to-b from-orange-900/40 via-purple-950/40 to-slate-950 flex flex-col justify-between p-4 pt-10">
                  
                  {/* Stream Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 bg-slate-900/60 p-1 pr-3 rounded-full border border-white/5">
                      <div className="w-7 h-7 rounded-full bg-orange-400 border border-amber-300 flex items-center justify-center text-xs font-bold text-slate-900">S</div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-white leading-none">Sehr_Star</span>
                        <span className="text-[8px] text-amber-400 leading-none">🌅 12.4K</span>
                      </div>
                    </div>
                    <div className="px-2.5 py-1 rounded-full bg-orange-600 text-[9px] font-bold text-white uppercase tracking-wider animate-pulse">
                      LIVE
                    </div>
                  </div>

                  {/* Visual animation center (PK or high-fidelity sunrise simulation) */}
                  <div className="my-auto flex flex-col items-center">
                    {/* Pulsing sunrise graphic */}
                    <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-orange-500 via-amber-500 to-yellow-300 flex items-center justify-center p-0.5 shadow-lg shadow-orange-500/20">
                      <div className="w-full h-full rounded-full bg-slate-950/40 backdrop-blur-sm flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-yellow-300 animate-spin" style={{ animationDuration: '10s' }} />
                      </div>
                      <div className="absolute -bottom-2 px-3 py-0.5 rounded-full bg-amber-400 text-[8px] font-bold text-slate-950 uppercase">
                        Super Host
                      </div>
                    </div>
                    <span className="mt-4 text-xs font-mono font-medium text-amber-300">Streaming live talent...</span>
                  </div>

                  {/* Comment & Gift Overlay */}
                  <div className="space-y-2">
                    {/* Interactive gift notification */}
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-gradient-to-r from-orange-600/90 to-amber-500/90 p-2 rounded-xl border border-amber-300/30 flex items-center gap-2"
                    >
                      <span className="text-lg">🏎️</span>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-white leading-none">Zara_Fan sent SUPER CAR!</span>
                        <span className="text-[7px] text-yellow-200">Value: 4,999 Coins</span>
                      </div>
                    </motion.div>

                    {/* Chat Comments */}
                    <div className="space-y-1.5 h-20 overflow-hidden">
                      {comments.map((comment) => (
                        <div key={comment.id} className="text-[10px] bg-slate-950/60 p-1.5 rounded-lg border border-white/5 leading-tight">
                          <span className={`${comment.color} font-bold mr-1`}>{comment.user}:</span>
                          <span className="text-slate-100">{comment.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* App Preview Video Simulation Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border ${
                isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              {/* Modal Close */}
              <button 
                onClick={() => setShowPreviewModal(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                id="close-preview-modal"
              >
                ✕
              </button>

              {/* Grid: App Video Simulation on Left, Interaction Description on Right */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Visual / Simulation Panel */}
                <div className="bg-slate-950 p-6 flex items-center justify-center h-[350px] md:h-[500px] border-r border-slate-800 relative">
                  
                  {/* Floating hearts */}
                  <div className="absolute bottom-16 right-10 flex flex-col space-y-4 pointer-events-none">
                    <motion.div animate={{ y: -100, opacity: 0, scale: [1, 1.5, 0] }} transition={{ duration: 3, repeat: Infinity }} className="text-xl">❤️</motion.div>
                    <motion.div animate={{ y: -80, opacity: 0, scale: [1, 1.2, 0] }} transition={{ duration: 2.5, delay: 0.5, repeat: Infinity }} className="text-xl">💖</motion.div>
                    <motion.div animate={{ y: -120, opacity: 0, scale: [1, 1.6, 0] }} transition={{ duration: 3.5, delay: 0.2, repeat: Infinity }} className="text-xl">🔥</motion.div>
                  </div>

                  {activeTab === 'stream' && (
                    <div className="relative w-[220px] aspect-[9/16] rounded-3xl overflow-hidden border border-orange-500/20 bg-gradient-to-b from-orange-950/50 via-slate-950 to-slate-950 flex flex-col justify-between p-3">
                      <div className="flex items-center justify-between">
                        <div className="bg-slate-900/80 px-2 py-0.5 rounded-full text-[8px] border border-white/5 text-white">Live stream: #TalentHour</div>
                        <div className="bg-red-500 text-[8px] font-bold px-1.5 py-0.5 rounded text-white uppercase">LIVE</div>
                      </div>
                      
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-orange-500 animate-pulse flex items-center justify-center text-xl">🎙️</div>
                        <span className="text-xs font-semibold text-slate-200 mt-2">Sara Live Singing</span>
                      </div>

                      <div className="space-y-1">
                        <div className="bg-white/10 p-1.5 rounded text-[8px] text-white">
                          <span className="text-yellow-400 font-bold">John_Doe:</span> Wow, outstanding vocals! 🎤❤️
                        </div>
                        <div className="bg-white/10 p-1.5 rounded text-[8px] text-white">
                          <span className="text-orange-400 font-bold">Zack:</span> Sing a sunrise song! 🌄
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'pk' && (
                    <div className="relative w-[220px] aspect-[9/16] rounded-3xl overflow-hidden border border-red-500/20 bg-slate-950 flex flex-col justify-between p-3">
                      <div className="bg-red-500 text-center text-[8px] font-bold py-1 rounded text-white uppercase tracking-widest flex items-center justify-center gap-1">
                        <Swords className="w-3 h-3" /> PK BATTLE SIMULATION
                      </div>

                      {/* Side by side streaming feeds */}
                      <div className="grid grid-cols-2 gap-1 my-2">
                        <div className="aspect-[3/4] bg-orange-900/40 rounded-xl flex items-center justify-center text-xs relative overflow-hidden border border-orange-500/30">
                          <span className="absolute top-1 left-1 text-[8px] bg-slate-950/80 px-1 rounded text-white">Host A</span>
                          👦
                        </div>
                        <div className="aspect-[3/4] bg-blue-900/40 rounded-xl flex items-center justify-center text-xs relative overflow-hidden border border-blue-500/30">
                          <span className="absolute top-1 left-1 text-[8px] bg-slate-950/80 px-1 rounded text-white">Host B</span>
                          👧
                        </div>
                      </div>

                      {/* Battle progress bar */}
                      <div className="space-y-1">
                        <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden flex">
                          <div className="bg-gradient-to-r from-orange-500 to-amber-500 w-[60%] h-full" />
                          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-[40%] h-full" />
                        </div>
                        <div className="flex justify-between text-[7px] font-mono text-slate-400">
                          <span>Team A: 12,400 pts</span>
                          <span>Team B: 8,900 pts</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'voice' && (
                    <div className="relative w-[220px] aspect-[9/16] rounded-3xl overflow-hidden border border-purple-500/20 bg-slate-950 flex flex-col justify-between p-3">
                      <div className="bg-purple-900/40 p-1 rounded border border-purple-500/10 text-center text-[8px] text-white">
                        🎙️ Voice Room: Let’s Chat!
                      </div>

                      {/* 6 seat grid */}
                      <div className="grid grid-cols-3 gap-2 my-auto">
                        {['🎙️ A', '👑 B', '🎧 C', '🌟 D', '🎵 E', '🔥 F'].map((seat, idx) => (
                          <div key={idx} className="aspect-square rounded-full bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-1 text-[10px]">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center font-bold text-[8px] text-white">
                              {idx + 1}
                            </div>
                            <span className="text-[7px] text-slate-400 mt-1">{seat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="text-[8px] bg-white/5 p-1.5 rounded text-center text-purple-300">
                        Join any audio pod & meet new friends!
                      </div>
                    </div>
                  )}

                </div>

                {/* Tab select and description */}
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <h3 className={`text-2xl font-display font-extrabold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Experience Sehr Live
                    </h3>
                    <p className={`text-sm mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      Explore real-time interactability, simulated straight from our upcoming mobile application interface.
                    </p>

                    {/* Simulation Toggles */}
                    <div className="space-y-3 mb-8">
                      <button 
                        onClick={() => setActiveTab('stream')}
                        className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                          activeTab === 'stream' 
                            ? 'border-orange-500 bg-orange-500/10 text-orange-500' 
                            : isDark ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-50'
                        }`}
                        id="tab-stream"
                      >
                        <Heart className="w-5 h-5 text-orange-500" />
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">Interactive Streaming</span>
                          <span className="text-xs text-slate-500">Live chat, custom emojis & real-time gifts</span>
                        </div>
                      </button>

                      <button 
                        onClick={() => setActiveTab('pk')}
                        className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                          activeTab === 'pk' 
                            ? 'border-orange-500 bg-orange-500/10 text-orange-500' 
                            : isDark ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-50'
                        }`}
                        id="tab-pk"
                      >
                        <Swords className="w-5 h-5 text-red-500" />
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">Epic PK Battles</span>
                          <span className="text-xs text-slate-500">Real-time point scoring face-offs for hosts</span>
                        </div>
                      </button>

                      <button 
                        onClick={() => setActiveTab('voice')}
                        className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                          activeTab === 'voice' 
                            ? 'border-orange-500 bg-orange-500/10 text-orange-500' 
                            : isDark ? 'border-white/10 hover:bg-slate-800' : 'border-slate-200 hover:bg-slate-50'
                        }`}
                        id="tab-voice"
                      >
                        <MessageSquare className="w-5 h-5 text-purple-500" />
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">Multi-Guest Voice Rooms</span>
                          <span className="text-xs text-slate-500">Join microphone audio pods seamlessly</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-dashed border-slate-700/50">
                    <button 
                      onClick={() => setShowPreviewModal(false)}
                      className={`px-6 py-2.5 rounded-xl font-bold text-sm border cursor-pointer ${
                        isDark ? 'border-white/10 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                      id="close-preview-footer"
                    >
                      Close Preview
                    </button>
                    <button 
                      onClick={() => {
                        setShowPreviewModal(false);
                        onOpenNotify();
                      }}
                      className="px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white cursor-pointer hover:opacity-95"
                      id="notify-preview"
                    >
                      Notify Me
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
