import React, { useState } from 'react';
import { 
  Tv, Swords, Gift, Crown, TrendingUp, Briefcase, Wallet, 
  CalendarDays, Users, Sparkles, MessageSquareText, Mic, 
  Send, ShieldAlert, Zap, Filter
} from 'lucide-react';
import { FEATURES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

const IconMap: { [key: string]: React.ComponentType<any> } = {
  Tv,
  Swords,
  Gift,
  Crown,
  TrendingUp,
  Briefcase,
  Wallet,
  CalendarDays,
  Users,
  Sparkles,
  MessageSquareText,
  Mic,
  Send,
  ShieldAlert,
  Zap
};

interface FeaturesProps {
  isDark: boolean;
}

export default function Features({ isDark }: FeaturesProps) {
  const [filter, setFilter] = useState<'all' | 'core' | 'monetization' | 'community' | 'utility'>('all');

  const categories = [
    { key: 'all', name: 'All Features' },
    { key: 'core', name: 'Core Systems' },
    { key: 'monetization', name: 'Monetization' },
    { key: 'community', name: 'Community' },
    { key: 'utility', name: 'Utility & Security' }
  ];

  const filteredFeatures = FEATURES.filter(f => filter === 'all' || f.category === filter);

  return (
    <section id="features" className={`py-20 md:py-28 transition-colors duration-300 relative ${
      isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
    }`}>
      {/* Accent vector designs */}
      <div className="absolute left-1/4 top-1/4 w-[300px] h-[300px] bg-gradient-to-tr from-orange-500/5 to-transparent blur-[80px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/4 w-[350px] h-[350px] bg-gradient-to-tr from-amber-500/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16">
          <div className="max-w-2xl text-center md:text-left mb-6 md:mb-0">
            <span className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3 block">
              Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
              Power Packed Features
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-orange-500 to-amber-500 mt-3 mb-4 rounded-full mx-auto md:mx-0" />
            <p className={`text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Sehr Live includes every tool and feature required to host engaging livestreams, generate rewards, and foster solid community spaces.
            </p>
          </div>

          {/* Mobile Filter Button and Dropdown / Desktop Filter Toggles */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all uppercase border cursor-pointer ${
                  filter === cat.key
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-md'
                    : isDark
                      ? 'border-white/5 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
                id={`filter-btn-${cat.key}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Features Bento/Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredFeatures.map((feat) => {
              const Icon = IconMap[feat.iconName] || Tv;
              return (
                <motion.div
                  key={feat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 group hover:scale-[1.02] hover:shadow-xl relative overflow-hidden ${
                    isDark 
                      ? 'bg-slate-900/60 border-white/5 hover:border-orange-500/30 shadow-md shadow-black/20' 
                      : 'bg-slate-50 border-slate-100 hover:border-orange-500/20 shadow-sm'
                  }`}
                >
                  {/* Subtle hover background highlight */}
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full bg-gradient-to-bl from-orange-500/5 to-transparent transition-opacity opacity-0 group-hover:opacity-100" />

                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500/10 to-amber-500/10 flex items-center justify-center text-orange-500 transition-all group-hover:scale-110 group-hover:from-orange-500 group-hover:to-amber-400 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-500/20">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className={`font-display font-bold text-lg md:text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {feat.title}
                    </h3>
                  </div>

                  <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
