import React, { useState } from 'react';
import { Smartphone, Radio, Swords, Mic, Heart, MessageSquare, Flame, Trophy, Award, Users, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScreenshotsProps {
  isDark: boolean;
}

export default function Screenshots({ isDark }: ScreenshotsProps) {
  const [activeScreen, setActiveScreen] = useState<'stream' | 'pk' | 'voice'>('stream');

  const screens = [
    {
      id: 'stream',
      name: 'Solo Live Broadcast',
      icon: Radio,
      description: 'Fully customized single-host stream room. Features real-time floating commentaries, multi-tier gifts support, responsive beauty filters, and a secure moderation panel.',
      color: 'from-orange-500 to-amber-500'
    },
    {
      id: 'pk',
      name: 'PK Battles Showcase',
      icon: Swords,
      description: 'Double host face-off screen. Real-time dual-rendered stream containers, active scoring slider bars, visual team badges, and automatic leaderboard integration.',
      color: 'from-red-500 to-orange-500'
    },
    {
      id: 'voice',
      name: '8-Seat Voice Podcast',
      icon: Mic,
      description: 'Audio-only collaboration pods. Generous multi-seat microphone layouts, active speakers highlights, localized mute states, public background music, and private guest waiting queues.',
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  return (
    <section id="screenshots" className={`py-20 md:py-28 transition-colors duration-300 relative overflow-hidden ${
      isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Decorative vectors */}
      <div className="absolute right-[-10%] bottom-[-10%] w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-[-10%] top-[-10%] w-[400px] h-[400px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3 block">
            Interface
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            Interactive App Showcase
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Toggle through actual simulated app screens below. See how the visual hierarchy, clean lines, and responsive layouts combine to create a stellar mobile ecosystem.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Controls Column (Left) */}
          <div className="lg:col-span-5 space-y-4">
            <span className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 block ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Select Screen Interface
            </span>
            {screens.map((sc) => {
              const Icon = sc.icon;
              const isActive = activeScreen === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => setActiveScreen(sc.id as any)}
                  className={`w-full text-left p-6 rounded-3xl border transition-all flex items-start gap-4 relative overflow-hidden group cursor-pointer ${
                    isActive
                      ? 'border-orange-500 bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent'
                      : isDark
                        ? 'border-white/5 bg-slate-950/40 hover:border-white/10 hover:bg-slate-800/40'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 shadow-sm'
                  }`}
                  id={`btn-screenshot-${sc.id}`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-all ${
                    isActive 
                      ? 'bg-gradient-to-tr from-orange-500 to-amber-400 shadow-md' 
                      : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <h3 className={`font-display font-bold text-lg leading-tight ${
                      isActive 
                        ? 'text-orange-500' 
                        : isDark ? 'text-white' : 'text-slate-900'
                    }`}>
                      {sc.name}
                    </h3>
                    <p className={`text-xs md:text-sm leading-relaxed ${
                      isActive 
                        ? isDark ? 'text-slate-300' : 'text-slate-700'
                        : 'text-slate-500'
                    }`}>
                      {sc.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Screenshot Phone Showcase (Right) */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-[300px] sm:w-[350px] aspect-[9/18.5] p-3.5 bg-slate-950 border-4 border-slate-800 rounded-[56px] shadow-2xl flex items-center justify-center">
              
              {/* Phone Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-6 rounded-2xl bg-slate-950 z-20 flex items-center justify-center">
                <div className="w-12 h-1 rounded-full bg-slate-800 mr-2" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
              </div>

              {/* Internal Screen Area */}
              <div className="relative w-full h-full rounded-[42px] overflow-hidden bg-slate-950">
                <AnimatePresence mode="wait">
                  {/* SOLO STREAM VIEW */}
                  {activeScreen === 'stream' && (
                    <motion.div
                      key="stream"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-b from-orange-950/20 via-slate-950 to-slate-950 flex flex-col justify-between p-4 pt-10 h-full"
                    >
                      {/* Room Top Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 pr-3 rounded-full border border-white/5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-sm font-bold text-slate-900">👸</div>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-white leading-none">Sehr_Diva</span>
                            <span className="text-[8px] text-amber-400 font-mono leading-none">🔥 45.2K Points</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <div className="px-2 py-0.5 rounded-lg bg-slate-900/60 text-[8px] text-slate-300">ID: 1042</div>
                          <div className="px-2 py-0.5 rounded-lg bg-red-600 text-[8px] font-bold text-white uppercase animate-pulse">LIVE</div>
                        </div>
                      </div>

                      {/* Video Stream Simulation Backdrop (glowing sunrise core) */}
                      <div className="my-auto flex flex-col items-center">
                        <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-orange-500/30 via-amber-500/30 to-transparent p-1 animate-pulse">
                          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-6xl">
                            🎙️
                          </div>
                        </div>
                        <span className="text-xs text-amber-400 font-bold mt-4 font-display">Singing "Golden Dawn"</span>
                        <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                          <Users className="w-3 h-3 text-orange-500" /> 1,245 Viewers
                        </span>
                      </div>

                      {/* Interaction footer */}
                      <div className="space-y-2">
                        {/* Interactive Chat Overlay */}
                        <div className="space-y-1.5 max-h-[110px] overflow-hidden">
                          <div className="bg-slate-900/60 p-2 rounded-xl border border-white/5 text-[9px] leading-tight">
                            <span className="text-orange-400 font-bold">Dave_R:</span> Simply beautiful performance! 🌟
                          </div>
                          <div className="bg-slate-900/60 p-2 rounded-xl border border-white/5 text-[9px] leading-tight">
                            <span className="text-pink-400 font-bold">Mimi_Star:</span> Sent you 5 Roses! 🌹🌹🌹
                          </div>
                        </div>

                        {/* Interactive Gift / Mic controls */}
                        <div className="flex justify-between items-center bg-slate-900/40 p-2 rounded-2xl border border-white/5">
                          <span className="text-[10px] text-slate-400">Say something...</span>
                          <div className="flex gap-2">
                            <span className="p-1.5 rounded-xl bg-slate-800 text-xs">💝</span>
                            <span className="p-1.5 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 text-xs">👑</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* PK BATTLE VIEW */}
                  {activeScreen === 'pk' && (
                    <motion.div
                      key="pk"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-slate-950 flex flex-col justify-between p-4 pt-10 h-full"
                    >
                      {/* PK Top Bar */}
                      <div className="bg-red-600 p-2 rounded-xl border border-red-500/30 text-center flex items-center justify-between text-white">
                        <span className="text-[10px] font-bold tracking-wider flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5 text-yellow-300 animate-pulse" /> PK TIME: 02:45
                        </span>
                        <span className="text-[9px] bg-slate-950/40 px-2 py-0.5 rounded-full font-mono uppercase font-bold text-yellow-300">
                          x2 Points
                        </span>
                      </div>

                      {/* Dual Stream Windows */}
                      <div className="grid grid-cols-2 gap-1.5 my-3 flex-1 items-center">
                        {/* Host A (Left) */}
                        <div className="aspect-[4/6] bg-gradient-to-b from-orange-950/40 to-slate-900 rounded-2xl border border-orange-500/30 flex flex-col justify-between p-2.5 relative overflow-hidden">
                          <span className="text-[8px] bg-slate-950/80 p-1 rounded font-bold text-white self-start">Host A</span>
                          <span className="text-4xl text-center">👦</span>
                          <span className="text-[9px] text-orange-400 font-mono font-bold text-center">Score: 14,500</span>
                        </div>
                        {/* Host B (Right) */}
                        <div className="aspect-[4/6] bg-gradient-to-b from-indigo-950/40 to-slate-900 rounded-2xl border border-blue-500/30 flex flex-col justify-between p-2.5 relative overflow-hidden">
                          <span className="text-[8px] bg-slate-950/80 p-1 rounded font-bold text-white self-start">Host B</span>
                          <span className="text-4xl text-center">👧</span>
                          <span className="text-[9px] text-blue-400 font-mono font-bold text-center">Score: 9,200</span>
                        </div>
                      </div>

                      {/* Point Scoring Slider Bar */}
                      <div className="space-y-1 mb-3">
                        <div className="h-3.5 w-full rounded-full bg-slate-900 border border-white/5 overflow-hidden flex">
                          <div className="bg-gradient-to-r from-orange-500 to-amber-500 w-[63%] h-full flex items-center justify-start pl-2">
                            <span className="text-[7px] text-white font-bold font-mono">63%</span>
                          </div>
                          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-[37%] h-full flex items-center justify-end pr-2">
                            <span className="text-[7px] text-white font-bold font-mono">37%</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[8px] text-slate-400 font-mono font-semibold">
                          <span>Team Sehr: 14.5K</span>
                          <span>Team Rival: 9.2K</span>
                        </div>
                      </div>

                      {/* Interactive system messages */}
                      <div className="bg-gradient-to-r from-orange-500/10 via-red-500/5 to-transparent p-2 rounded-xl border border-orange-500/20 text-[8px] text-orange-400 font-semibold mb-2">
                        🔥 Admin: Team Sehr triggers MVP Boost!
                      </div>
                    </motion.div>
                  )}

                  {/* VOICE CHAT VIEW */}
                  {activeScreen === 'voice' && (
                    <motion.div
                      key="voice"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-slate-950 flex flex-col justify-between p-4 pt-10 h-full"
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-white">🎙️ Acoustic Lounge Pod</span>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3 h-3 text-purple-400" />
                          <span className="text-[9px] text-purple-400 font-bold">142 listening</span>
                        </div>
                      </div>

                      {/* Voice grid (8 seats) */}
                      <div className="grid grid-cols-3 gap-3 my-auto">
                        {[
                          { name: 'Boss', img: '👑', active: true },
                          { name: 'Soprano', img: '👩', active: true },
                          { name: 'Guitar', img: '🎸', active: false },
                          { name: 'Luna', img: '🌙', active: false },
                          { name: 'Echo', img: '👦', active: false },
                          { name: 'Tempo', img: '🥁', active: false },
                          { name: 'Guest 7', img: '🔒', active: false },
                          { name: 'Guest 8', img: '🔒', active: false },
                          { name: 'Guest 9', img: '🔒', active: false }
                        ].map((seat, idx) => (
                          <div key={idx} className="flex flex-col items-center">
                            <div className={`w-11 h-11 rounded-full flex items-center justify-center text-xl relative ${
                              seat.active 
                                ? 'bg-slate-900 border-2 border-purple-500 shadow-lg shadow-purple-500/20' 
                                : 'bg-slate-900/60 border border-slate-800'
                            }`}>
                              {seat.img}
                              {seat.active && (
                                <span className="absolute -bottom-1 right-0 bg-purple-500 text-[6px] text-white px-1 rounded-full border border-slate-950">
                                  ON
                                </span>
                              )}
                            </div>
                            <span className="text-[8px] text-slate-400 mt-1 font-sans leading-none">{seat.name}</span>
                          </div>
                        ))}
                      </div>

                      {/* Waveform graphic */}
                      <div className="p-3 bg-purple-950/20 rounded-2xl border border-purple-500/15 flex items-center justify-center gap-1.5 mb-2">
                        <div className="h-4 w-1 bg-purple-500 rounded-full animate-pulse" />
                        <div className="h-6 w-1 bg-purple-400 rounded-full animate-pulse" />
                        <div className="h-5 w-1 bg-purple-300 rounded-full animate-pulse" />
                        <div className="h-7 w-1 bg-pink-400 rounded-full animate-pulse" />
                        <div className="h-4 w-1 bg-purple-500 rounded-full animate-pulse" />
                        <span className="text-[9px] text-purple-300 font-semibold ml-2">Active voice feed...</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
