import React, { useState, useEffect } from 'react';
import { Gift as GiftIcon, Coins, Sparkles, Star, Award, Heart, Shield } from 'lucide-react';
import { GIFTS } from '../data';
import { Gift } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface GiftShowcaseProps {
  isDark: boolean;
}

export default function GiftShowcase({ isDark }: GiftShowcaseProps) {
  const [activeGift, setActiveGift] = useState<Gift | null>(null);
  const [triggerCount, setTriggerCount] = useState(0);

  // Auto clear active gift animation after 4.5 seconds
  useEffect(() => {
    if (activeGift) {
      const timer = setTimeout(() => {
        setActiveGift(null);
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [activeGift, triggerCount]);

  const handleGiftClick = (gift: Gift) => {
    setActiveGift(null); // Reset current
    // Force a minor delay to re-trigger AnimatePresence for the same gift if clicked twice
    setTimeout(() => {
      setActiveGift(gift);
      setTriggerCount(prev => prev + 1);
    }, 50);
  };

  const getRarityStyles = (rarity: 'common' | 'rare' | 'epic' | 'legendary') => {
    switch (rarity) {
      case 'common':
        return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
      case 'rare':
        return 'text-sky-500 bg-sky-500/10 border-sky-500/20';
      case 'epic':
        return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
      case 'legendary':
        return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    }
  };

  const getCardGradient = (rarity: 'common' | 'rare' | 'epic' | 'legendary') => {
    switch (rarity) {
      case 'common':
        return 'from-slate-500/5 to-transparent hover:border-slate-400/30';
      case 'rare':
        return 'from-sky-500/5 to-transparent hover:border-sky-400/30';
      case 'epic':
        return 'from-purple-500/5 to-transparent hover:border-purple-400/30';
      case 'legendary':
        return 'from-amber-500/10 to-orange-500/5 hover:border-amber-400/30';
    }
  };

  return (
    <section id="gifts" className={`py-20 md:py-28 transition-colors duration-300 relative ${
      isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
    }`}>
      {/* Decorative Blur Backdrops */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-[300px] h-[300px] bg-orange-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-orange-500/10 text-orange-500 border border-orange-500/20 mb-3">
            <GiftIcon className="w-3.5 h-3.5" /> 3D Virtual Economy
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            Premium Gift Showcase
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Click on any luxury gift below to trigger its custom **in-app premium animation simulation** directly on the screen! Experience the high-fidelity spectacles that drive viewer engagement.
          </p>
        </div>

        {/* Gifts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {GIFTS.map((gift) => (
            <button
              key={gift.id}
              onClick={() => handleGiftClick(gift)}
              className={`p-6 rounded-3xl border text-center transition-all duration-300 hover:scale-[1.03] group relative overflow-hidden flex flex-col justify-between items-center cursor-pointer ${
                isDark 
                  ? 'bg-slate-900/60 border-white/5' 
                  : 'bg-slate-50 border-slate-100 shadow-sm'
              } bg-gradient-to-b ${getCardGradient(gift.rarity)}`}
              id={`gift-card-${gift.id}`}
            >
              <span className={`absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border ${getRarityStyles(gift.rarity)}`}>
                {gift.rarity}
              </span>

              {/* Large floating Icon Container */}
              <div className="relative my-6 w-20 h-20 rounded-full flex items-center justify-center bg-slate-900/10 dark:bg-slate-50/5 group-hover:scale-110 transition-all duration-300">
                <span className="text-5xl group-hover:animate-bounce select-none">{gift.icon}</span>
                {gift.rarity === 'legendary' && (
                  <span className="absolute -bottom-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500"></span>
                  </span>
                )}
              </div>

              <div className="w-full">
                <h3 className={`font-display font-bold text-base md:text-lg mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {gift.name}
                </h3>
                <p className={`text-[10px] md:text-xs leading-tight mb-4 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {gift.description}
                </p>

                {/* Coin Tag */}
                <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-2xl border border-amber-500/20 text-xs font-mono font-bold">
                  <Coins className="w-3.5 h-3.5 fill-current" />
                  {gift.coins.toLocaleString()} Coins
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Full screen / Floating Gift Animation simulation overlay */}
      <AnimatePresence>
        {activeGift && (
          <div className="fixed inset-0 z-50 pointer-events-none flex flex-col justify-between items-center p-8 bg-slate-950/25">
            
            {/* Top Stream Banner Alert */}
            <motion.div
              initial={{ opacity: 0, y: -80, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.95 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="mt-16 w-full max-w-md bg-gradient-to-r from-slate-950 via-orange-950/95 to-slate-950/80 backdrop-blur-md rounded-2xl border border-orange-500/40 p-4 flex items-center gap-3.5 shadow-2xl shadow-orange-500/20 pointer-events-auto"
            >
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-xl font-bold border border-yellow-300">
                👤
              </div>
              <div className="flex-1 flex flex-col leading-tight">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">Premium Gift Action</span>
                <span className="text-sm font-display font-bold text-white">
                  Sehr_Fan <span className="text-orange-400">sent</span> {activeGift.name} {activeGift.icon}!
                </span>
                <span className="text-[9px] text-slate-400 mt-0.5">Value: {activeGift.coins.toLocaleString()} Coins (${(activeGift.coins * 0.01).toFixed(2)})</span>
              </div>
              <div className="text-3xl animate-pulse">{activeGift.icon}</div>
            </motion.div>

            {/* Middle Container for Custom Animated Graphics */}
            <div className="absolute inset-0 z-40 flex items-center justify-center overflow-hidden">
              
              {/* 1. Rose Animation */}
              {activeGift.animationType === 'rose' && (
                <div className="relative w-full h-full">
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: '110vh', x: `${10 + Math.random() * 80}vw`, scale: 0.5 + Math.random() * 0.5, rotate: 0 }}
                      animate={{ opacity: [0, 1, 1, 0], y: '-10vh', rotate: Math.random() * 360 }}
                      transition={{ duration: 2.5 + Math.random() * 1.5, delay: i * 0.15, ease: 'easeOut' }}
                      className="absolute text-4xl select-none"
                    >
                      🌹
                    </motion.div>
                  ))}
                </div>
              )}

              {/* 2. Heart Animation */}
              {activeGift.animationType === 'heart' && (
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Exploding hearts from center */}
                  {[...Array(25)].map((_, i) => {
                    const angle = (i / 25) * 360 * (Math.PI / 180);
                    const distance = 100 + Math.random() * 250;
                    const destX = Math.cos(angle) * distance;
                    const destY = Math.sin(angle) * distance;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                        animate={{ opacity: [0, 1, 1, 0], x: destX, y: destY, scale: 1.2 + Math.random() }}
                        transition={{ duration: 2 + Math.random() * 1, ease: 'easeOut' }}
                        className="absolute text-4xl select-none"
                      >
                        💝
                      </motion.div>
                    );
                  })}
                  {/* Huge pulse center heart */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.4, 0.9, 1.2, 0], opacity: [0, 1, 1, 1, 0] }}
                    transition={{ duration: 3.5, ease: 'easeInOut' }}
                    className="absolute text-9xl select-none filter drop-shadow-[0_10px_15px_rgba(244,63,94,0.4)]"
                  >
                    💖
                  </motion.div>
                </div>
              )}

              {/* 3. Crown Animation */}
              {activeGift.animationType === 'crown' && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ y: -300, scale: 0.3, opacity: 0, rotate: -45 }}
                    animate={{ y: 0, scale: [0.3, 1.3, 1], opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 1.5, type: 'spring' }}
                    className="text-9xl select-none filter drop-shadow-[0_15px_25px_rgba(245,158,11,0.5)]"
                  >
                    👑
                  </motion.div>
                  {/* Sparkles rotating around the crown */}
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: [0, 1, 0], 
                        scale: [0, 1.5, 0],
                        x: Math.cos((i / 10) * 2 * Math.PI) * 120,
                        y: Math.sin((i / 10) * 2 * Math.PI) * 120
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.1 }}
                      className="absolute text-2xl"
                    >
                      ✨
                    </motion.div>
                  ))}
                </div>
              )}

              {/* 4. Super Car Animation */}
              {activeGift.animationType === 'car' && (
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                  <motion.div
                    initial={{ x: '-100vw', y: 50, scale: 0.8, rotate: 10 }}
                    animate={{ 
                      x: ['-100vw', '-10vw', '10vw', '100vw'],
                      y: [50, 20, 20, -50],
                      scale: [0.8, 1.4, 1.4, 0.7],
                      rotate: [10, 0, -5, -20]
                    }}
                    transition={{ duration: 3, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
                    className="text-9xl select-none filter drop-shadow-[0_15px_15px_rgba(239,68,68,0.4)]"
                  >
                    🏎️💨
                  </motion.div>
                  {/* Speed lines */}
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: '100vw', y: -100 + i * 50 }}
                      animate={{ opacity: [0, 0.4, 0], x: '-100vw' }}
                      transition={{ duration: 1.2, delay: i * 0.15 }}
                      className="absolute h-0.5 bg-gradient-to-r from-transparent via-white to-transparent w-[300px]"
                    />
                  ))}
                </div>
              )}

              {/* 5. Luxury Yacht Animation */}
              {activeGift.animationType === 'yacht' && (
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                  {/* Waving water backdrop */}
                  <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    animate={{ y: 80, opacity: 0.25 }}
                    className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-blue-600 to-cyan-400 blur-sm"
                  />
                  
                  <motion.div
                    initial={{ x: '100vw', y: 40, scale: 0.8 }}
                    animate={{ 
                      x: ['100vw', '0vw', '-100vw'],
                      y: [40, 0, -20],
                      scale: [0.8, 1.5, 0.6]
                    }}
                    transition={{ duration: 4, ease: 'easeInOut' }}
                    className="text-9xl select-none filter drop-shadow-[0_12px_20px_rgba(59,130,246,0.3)]"
                  >
                    🚢🌊
                  </motion.div>
                </div>
              )}

              {/* 6. Castle Animation */}
              {activeGift.animationType === 'castle' && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {/* Sparkles or fireworks */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0, y: 0 }}
                      animate={{ 
                        opacity: [0, 1, 0], 
                        scale: [0, 1.8, 0],
                        y: -80 - Math.random() * 80,
                        x: -120 + Math.random() * 240
                      }}
                      transition={{ duration: 2, delay: i * 0.25 }}
                      className="absolute text-3xl"
                    >
                      🎆
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ scale: 0, y: 100, opacity: 0 }}
                    animate={{ scale: [0, 1.2, 1], y: 0, opacity: 1 }}
                    transition={{ duration: 1.8, type: 'spring' }}
                    className="text-9xl select-none filter drop-shadow-[0_20px_30px_rgba(139,92,246,0.5)]"
                  >
                    🏰
                  </motion.div>
                </div>
              )}

              {/* 7. Sunrise Animation */}
              {activeGift.animationType === 'sunrise' && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {/* Huge glowing back circle */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.8, 1.5], opacity: [0, 0.7, 0.35] }}
                    transition={{ duration: 3.5, ease: 'easeOut' }}
                    className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-orange-500 via-amber-500 to-yellow-400 blur-2xl"
                  />

                  {/* Rising Sun */}
                  <motion.div
                    initial={{ y: 250, scale: 0.5, opacity: 0 }}
                    animate={{ y: -10, scale: [0.5, 1.3, 1], opacity: 1 }}
                    transition={{ duration: 2.2, type: 'spring' }}
                    className="text-9xl select-none z-10 filter drop-shadow-[0_15px_30px_rgba(251,146,60,0.6)]"
                  >
                    🌅
                  </motion.div>

                  <motion.span
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: [0, 1, 1], y: 0 }}
                    transition={{ duration: 2.8, delay: 0.6 }}
                    className="text-xl font-display font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 z-20 mt-4 uppercase"
                  >
                    SEHR SUNRISE DAWN
                  </motion.span>
                </div>
              )}

              {/* 8. Universe Animation */}
              {activeGift.animationType === 'universe' && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {/* Black hole orb center */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: [0, 2.2, 1.8], opacity: [0, 0.9, 0.5], rotate: 360 }}
                    transition={{ duration: 4, ease: 'easeOut' }}
                    className="absolute w-[400px] h-[400px] rounded-full bg-radial from-indigo-950 via-purple-950/40 to-transparent blur-xl"
                  />

                  {/* Central Planet */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180, opacity: 0 }}
                    animate={{ scale: [0, 1.3, 1], rotate: 0, opacity: 1 }}
                    transition={{ duration: 2.2, type: 'spring' }}
                    className="text-9xl select-none z-10 filter drop-shadow-[0_15px_30px_rgba(168,85,247,0.5)]"
                  >
                    🪐
                  </motion.div>

                  {/* Small orbiting particles */}
                  {['🌎', '🌙', '⭐', '☄️', '🌌'].map((symbol, idx) => {
                    const angle = (idx / 5) * 2 * Math.PI;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 0, y: 0 }}
                        animate={{ 
                          opacity: [0, 1, 1, 0],
                          x: [0, Math.cos(angle) * 160, Math.cos(angle + Math.PI) * 160, 0],
                          y: [0, Math.sin(angle) * 160, Math.sin(angle + Math.PI) * 160, 0],
                          scale: [0.5, 1.2, 1.2, 0.5]
                        }}
                        transition={{ duration: 4, ease: 'easeInOut' }}
                        className="absolute text-3xl z-20"
                      >
                        {symbol}
                      </motion.div>
                    );
                  })}
                </div>
              )}

            </div>

            {/* Bottom notification toast */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mb-8 bg-slate-900/90 text-slate-300 px-6 py-2 rounded-full border border-white/10 text-xs font-mono tracking-wide"
            >
              Simulating live animation. Click other card to experience.
            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
