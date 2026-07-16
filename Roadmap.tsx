import React from 'react';
import { CheckCircle, Flame, Star, Orbit, ArrowUpRight } from 'lucide-react';
import { ROADMAP } from '../data';

interface RoadmapProps {
  isDark: boolean;
}

export default function Roadmap({ isDark }: RoadmapProps) {
  return (
    <section id="roadmap" className={`py-20 md:py-28 transition-colors duration-300 relative ${
      isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
    }`}>
      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-0 top-1/4 w-[300px] h-[300px] bg-orange-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-[350px] h-[350px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3 block">
            Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            Future Product Roadmap
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Explore our roadmap as we aggressively expand the Sehr Live ecosystem, release native platforms, support world-class creators, and roll out verified integrations.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-slate-700/50 dark:border-white/10 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 max-w-4xl">
          {ROADMAP.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const isCompleted = item.status === 'completed';
            const isInProgress = item.status === 'in-progress';

            return (
              <div 
                key={item.id} 
                className={`relative mb-12 md:mb-16 last:mb-0 flex flex-col md:flex-row items-start ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Bullet Marker Node */}
                <div className="absolute -left-[9px] md:-left-0 md:left-1/2 md:-translate-x-1/2 top-1.5 z-20 flex items-center justify-center">
                  {isCompleted ? (
                    <div className="w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/30" />
                  ) : isInProgress ? (
                    <div className="relative flex h-4.5 w-4.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-orange-500 border-4 border-slate-950 shadow-md"></span>
                    </div>
                  ) : (
                    <div className="w-4 h-4 rounded-full bg-slate-700 border-4 border-slate-950 flex items-center justify-center" />
                  )}
                </div>

                {/* Timeline Content Block */}
                <div className={`w-full md:w-1/2 px-6 md:px-10 ${
                  isLeft ? 'md:text-right' : 'md:text-left'
                }`}>
                  <div className={`p-6 rounded-3xl border transition-all hover:scale-[1.01] relative overflow-hidden ${
                    isCompleted 
                      ? 'border-emerald-500/20 bg-emerald-500/5' 
                      : isInProgress 
                        ? 'border-orange-500/20 bg-orange-500/5' 
                        : isDark ? 'border-white/5 bg-slate-900/40' : 'border-slate-200 bg-slate-50'
                  }`}>
                    {/* Top row */}
                    <div className={`flex items-center gap-2 mb-3 ${
                      isLeft ? 'md:justify-end' : 'md:justify-start'
                    }`}>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-orange-500/10 text-orange-500 px-2.5 py-1 rounded-full border border-orange-500/20">
                        {item.phase}
                      </span>
                      <span className={`text-[10px] font-mono font-bold uppercase ${
                        isCompleted ? 'text-emerald-500' : isInProgress ? 'text-orange-500' : 'text-slate-500'
                      }`}>
                        {item.date}
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 className={`text-xl font-display font-extrabold mb-2.5 flex items-center gap-2 ${
                      isLeft ? 'md:justify-end' : 'md:justify-start'
                    } ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {isCompleted && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />}
                      {isInProgress && <Flame className="w-5 h-5 text-orange-500 shrink-0 animate-pulse" />}
                      {!isCompleted && !isInProgress && <Orbit className="w-5 h-5 text-slate-500 shrink-0" />}
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className={`text-xs md:text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.description}
                    </p>

                    {/* Status Badge */}
                    <div className={`mt-4 flex ${
                      isLeft ? 'md:justify-end' : 'md:justify-start'
                    }`}>
                      <span className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
                        isCompleted 
                          ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/20' 
                          : isInProgress 
                            ? 'bg-orange-500/15 text-orange-500 border border-orange-500/20 animate-pulse' 
                            : 'bg-slate-500/10 text-slate-500 border border-slate-500/15'
                      }`}>
                        {item.status === 'completed' ? 'Verified Done' : item.status === 'in-progress' ? 'Active Dev' : 'Scheduled Future'}
                      </span>
                    </div>

                  </div>
                </div>

                {/* Empty Spacer Column for Desktop */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
