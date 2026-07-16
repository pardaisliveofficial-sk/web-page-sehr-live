import React, { useState } from 'react';
import { Coins, Trophy, Briefcase, Landmark, CalendarDays, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface EarningsProps {
  isDark: boolean;
  onOpenNotify: () => void;
}

export default function Earnings({ isDark, onOpenNotify }: EarningsProps) {
  // Calculator states
  const [dailyCoins, setDailyCoins] = useState(50000); // 50K Coins standard
  const [streamDays, setStreamDays] = useState(20); // 20 days/month
  const [isAgencyHost, setIsAgencyHost] = useState(true);
  const [hostTier, setHostTier] = useState<'standard' | 'silver' | 'gold' | 'diamond'>('silver');

  // Multipliers based on host tier
  const tierMultipliers = {
    standard: 1.0,
    silver: 1.15,
    gold: 1.3,
    diamond: 1.5,
  };

  // Conversions: 10,000 coins = $10 USD (standard platform formula)
  const COIN_TO_USD_RATE = 0.001; // 1 Coin = $0.001 USD

  const calculateMonthlyEarnings = () => {
    const rawCoins = dailyCoins * streamDays;
    const tierBonus = tierMultipliers[hostTier];
    const agencyBonus = isAgencyHost ? 1.2 : 1.0; // 20% extra agency bonus
    const totalCoins = rawCoins * tierBonus * agencyBonus;
    return Math.round(totalCoins * COIN_TO_USD_RATE);
  };

  const monthlyUSD = calculateMonthlyEarnings();
  const annualUSD = monthlyUSD * 12;

  const earningMethods = [
    {
      id: 'receive-gifts',
      title: 'Receive Virtual Gifts',
      description: 'Receive stunning virtual items from your viewers during streams. Instantly converted to cashable coins in your wallet.',
      icon: Coins,
      color: 'from-orange-500 to-amber-500'
    },
    {
      id: 'become-host',
      title: 'Become an Official Host',
      description: 'Register as a verified creator. Claim hourly streaming incentives and stand out with an official profile badge.',
      icon: Sparkles,
      color: 'from-amber-500 to-yellow-500'
    },
    {
      id: 'join-agency',
      title: 'Join an Official Agency',
      description: 'Access institutional backing, coaching, and a 20% premium bonus on your monthly performance output.',
      icon: Landmark,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      id: 'pk-competitions',
      title: 'PK Competitions',
      description: 'Slam other creators in thrilling PK battles. Gain massive coin boosts as viewer interactions spike.',
      icon: Trophy,
      color: 'from-red-500 to-orange-500'
    },
    {
      id: 'participate-events',
      title: 'Platform Events',
      description: 'Compete in themed weekly activities, holiday celebrations, and leaderboard events for major cash prizes.',
      icon: CalendarDays,
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 'monthly-rewards',
      title: 'Monthly Loyalty Bonuses',
      description: 'Hit stream milestone target goals (e.g. 40 hours/month) to trigger baseline cash stipends from Sehr Live.',
      icon: Briefcase,
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section id="earnings" className={`py-20 md:py-28 transition-colors duration-300 relative ${
      isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Decorative Orbs */}
      <div className="absolute right-0 top-0 w-[450px] h-[450px] bg-gradient-to-tr from-amber-500/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-gradient-to-tr from-orange-500/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3 block">
            Monetization
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            Turn Creativity Into Steady Income
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Sehr Live offers industry-leading conversion ratios, generous hourly support, and structural bonuses. See the multiple pathways you can utilize to build your stream empire.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Earning Cards Grid (Left) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {earningMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.id}
                  className={`p-6 rounded-3xl border flex flex-col justify-between transition-all hover:scale-[1.01] relative overflow-hidden group ${
                    isDark 
                      ? 'bg-slate-950/40 border-white/5 hover:border-orange-500/20 shadow-md shadow-black/10' 
                      : 'bg-white border-slate-200 hover:border-orange-500/10 shadow-sm'
                  }`}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-gradient-to-bl from-orange-500/5 to-transparent pointer-events-none" />
                  
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-orange-500/10 to-amber-500/10 text-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`font-display font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {method.title}
                    </h3>
                    <p className={`text-xs md:text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {method.description}
                    </p>
                  </div>

                  <span className="text-[10px] font-mono text-orange-500 font-bold uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Learn More →
                  </span>
                </div>
              );
            })}
          </div>

          {/* Earning Estimator Widget (Right) */}
          <div className="lg:col-span-5">
            <div className={`p-8 rounded-3xl border shadow-xl relative overflow-hidden ${
              isDark ? 'bg-slate-950/70 border-white/10' : 'bg-white border-slate-200'
            } glassmorphism`}>
              {/* Sunrise glowing bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400" />

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Coins className="w-5 h-5 text-amber-500" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-500">
                    Interactive Estimator
                  </span>
                </div>
                <h3 className={`text-2xl font-display font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Host Earnings Calculator
                </h3>
                <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Estimate your revenue potential based on platform parameters.
                </p>
              </div>

              {/* Controls */}
              <div className="space-y-6">
                {/* Coins Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Daily Gift Volume</span>
                    <span className="text-amber-500 font-mono font-bold">{(dailyCoins).toLocaleString()} Coins / day</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="500000"
                    step="10000"
                    value={dailyCoins}
                    onChange={(e) => setDailyCoins(Number(e.target.value))}
                    className="w-full h-2 rounded-lg bg-slate-800 accent-orange-500 cursor-pointer"
                    id="slider-daily-coins"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>10K coins</span>
                    <span>500K coins</span>
                  </div>
                </div>

                {/* Days Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Streaming Days / Month</span>
                    <span className="text-orange-500 font-mono font-bold">{streamDays} Days</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="30"
                    step="1"
                    value={streamDays}
                    onChange={(e) => setStreamDays(Number(e.target.value))}
                    className="w-full h-2 rounded-lg bg-slate-800 accent-orange-500 cursor-pointer"
                    id="slider-stream-days"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>10 Days</span>
                    <span>30 Days</span>
                  </div>
                </div>

                {/* Dropdowns / Checkbox Row */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Host Level */}
                  <div className="space-y-2">
                    <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      Host Star Level
                    </label>
                    <select
                      value={hostTier}
                      onChange={(e) => setHostTier(e.target.value as any)}
                      className={`w-full p-2.5 rounded-xl border text-xs font-semibold focus:border-orange-500 focus:outline-none ${
                        isDark 
                          ? 'bg-slate-900 border-white/10 text-slate-300' 
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                      id="select-host-tier"
                    >
                      <option value="standard">⭐ Star Level 1 (1.0x)</option>
                      <option value="silver">🥈 Silver Star (1.15x)</option>
                      <option value="gold">🥇 Gold Star (1.3x)</option>
                      <option value="diamond">💎 Diamond Star (1.5x)</option>
                    </select>
                  </div>

                  {/* Agency Status */}
                  <div className="space-y-2">
                    <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      Agency Membership
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsAgencyHost(!isAgencyHost)}
                      className={`w-full p-2.5 rounded-xl border text-xs font-bold text-center transition-colors cursor-pointer ${
                        isAgencyHost
                          ? 'border-orange-500 bg-orange-500/10 text-orange-500'
                          : isDark
                            ? 'border-white/10 bg-slate-900 text-slate-400 hover:text-slate-300'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-950'
                      }`}
                      id="btn-agency-member"
                    >
                      {isAgencyHost ? 'Yes (+20% bonus)' : 'No (Standard)'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Dynamic Calculation Output */}
              <div className="mt-8 pt-6 border-t border-dashed border-slate-800/40">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className={`p-4 rounded-2xl ${isDark ? 'bg-slate-900/60' : 'bg-slate-100'}`}>
                    <span className={`text-[10px] font-mono uppercase tracking-wider block mb-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                      Est. Monthly Income
                    </span>
                    <span className="text-2xl sm:text-3xl font-display font-extrabold text-orange-500">
                      ${monthlyUSD.toLocaleString()}
                    </span>
                    <span className={`text-[9px] block font-semibold mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      USD / month
                    </span>
                  </div>

                  <div className={`p-4 rounded-2xl ${isDark ? 'bg-slate-900/60' : 'bg-slate-100'}`}>
                    <span className={`text-[10px] font-mono uppercase tracking-wider block mb-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                      Est. Annual Income
                    </span>
                    <span className="text-2xl sm:text-3xl font-display font-extrabold text-amber-500">
                      ${annualUSD.toLocaleString()}
                    </span>
                    <span className={`text-[9px] block font-semibold mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      USD / year
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={onOpenNotify}
                    className="w-full py-4 rounded-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:opacity-95 text-white flex items-center justify-center gap-2 text-sm shadow-md shadow-orange-500/10 cursor-pointer"
                    id="onboard-host"
                  >
                    Onboard as Official Host Now
                  </button>
                  <span className={`text-[10px] block text-center mt-3 leading-tight ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    *Note: Estimations are based on 10,000 Coins = $10 USD payout. Actual agency contracts may offer higher performance tier payout rates.
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
