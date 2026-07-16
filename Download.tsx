import React, { useState } from 'react';
import { Smartphone, Play, Apple, Sparkles, Bell, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DownloadProps {
  isDark: boolean;
}

export default function Download({ isDark }: DownloadProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API registration call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="download" className="relative py-20 md:py-28 overflow-hidden">
      {/* Immersive glowing background sunrise */}
      <div className="absolute inset-0 bg-slate-950 pointer-events-none z-0" />
      
      {/* Large sunrise sphere bottom-right */}
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-radial from-orange-500/15 via-amber-500/5 to-transparent blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-radial from-blue-500/10 via-transparent to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Download Left: Slogans & Badges */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-orange-500/15 text-orange-400 border border-orange-500/30">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Launching Globally Soon
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight leading-tight">
              Ready to claim your Sunrise Spot?
            </h2>
            
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Sehr Live is currently in exclusive private beta testing with selected agencies and top hosts. Enter your email below to receive instant launch alerts, priority onboarding badges, and 1,000 free starting coins!
            </p>

            {/* Email form with success triggers */}
            <div className="max-w-md mx-auto lg:mx-0">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col sm:flex-row gap-3 mt-6 p-1.5 rounded-2xl bg-slate-900 border border-white/10 focus-within:border-orange-500/40"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Enter your email for early access..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-white text-sm placeholder-slate-500 focus:ring-0 focus:outline-none"
                      disabled={isLoading}
                      id="early-access-email"
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      id="early-access-submit"
                    >
                      {isLoading ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Bell className="w-4 h-4" />
                          Notify Me
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-4"
                  >
                    <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-emerald-400 font-display font-bold text-base leading-none">Registration Confirmed!</h4>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Excellent! We have locked down your spots and reserved your <span className="text-yellow-400 font-bold">1,000 Free Coins</span> bonus reward. We will notify you at <span className="text-white font-mono font-medium">{email}</span> the very second we go live.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Download Right: Heavy animated badges */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row justify-center items-center gap-6">
            
            {/* Play Store Card */}
            <div className="w-full sm:w-64 p-8 rounded-3xl bg-slate-900 border border-white/10 text-center flex flex-col justify-between items-center relative overflow-hidden group hover:border-orange-500/40 transition-all duration-300">
              {/* Decorative top orange bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500" />
              
              <div className="my-4 w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 fill-current" />
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Available on</span>
                <h3 className="font-display font-bold text-xl text-white mt-1 mb-2">Android Devices</h3>
                <p className="text-xs text-slate-400 mb-6">Download via Google Play Store</p>
              </div>

              <div className="w-full">
                <span className="w-full py-3 block rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500 font-mono text-xs font-bold uppercase tracking-wider">
                  Coming Soon
                </span>
              </div>
            </div>

            {/* Apple App Store Card */}
            <div className="w-full sm:w-64 p-8 rounded-3xl bg-slate-900 border border-white/10 text-center flex flex-col justify-between items-center relative overflow-hidden group hover:border-orange-500/40 transition-all duration-300">
              {/* Decorative top orange bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500" />
              
              <div className="my-4 w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                <Apple className="w-8 h-8 fill-current" />
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Available on</span>
                <h3 className="font-display font-bold text-xl text-white mt-1 mb-2">Apple Devices</h3>
                <p className="text-xs text-slate-400 mb-6">Download via iOS App Store</p>
              </div>

              <div className="w-full">
                <span className="w-full py-3 block rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500 font-mono text-xs font-bold uppercase tracking-wider">
                  Coming Soon
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
