import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Earnings from './components/Earnings';
import GiftShowcase from './components/GiftShowcase';
import Screenshots from './components/Screenshots';
import Roadmap from './components/Roadmap';
import FAQ from './components/FAQ';
import Download from './components/Download';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, AlertCircle, X, Bell } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [notifyForm, setNotifyForm] = useState({
    email: '',
    role: 'host', // host, agency, viewer
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sync theme with document class list
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyForm.email) return;

    setIsLoading(true);
    // Simulate register
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleCloseModal = () => {
    setShowNotifyModal(false);
    // Reset state after transition completes
    setTimeout(() => {
      setIsSubmitted(false);
      setNotifyForm({ email: '', role: 'host' });
    }, 300);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Top Banner alert */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 text-white text-center py-2 px-4 text-xs font-semibold tracking-wider uppercase font-display flex items-center justify-center gap-1.5 shadow-md relative z-50">
        <Sparkles className="w-4 h-4 animate-pulse shrink-0" />
        Sehr Live Beta Registrations are now active! Save your custom handle & claim 1,000 Coins reward.
      </div>

      {/* Primary Landing Page Components */}
      <Header 
        isDark={isDark} 
        setIsDark={setIsDark} 
        onOpenNotify={() => setShowNotifyModal(true)} 
      />
      
      <main className="relative">
        <Hero 
          isDark={isDark} 
          onOpenNotify={() => setShowNotifyModal(true)} 
        />
        
        <About 
          isDark={isDark} 
          onOpenNotify={() => setShowNotifyModal(true)} 
        />
        
        <Features 
          isDark={isDark} 
        />
        
        <Earnings 
          isDark={isDark} 
          onOpenNotify={() => setShowNotifyModal(true)} 
        />
        
        <GiftShowcase 
          isDark={isDark} 
        />
        
        <Screenshots 
          isDark={isDark} 
        />
        
        <Roadmap 
          isDark={isDark} 
        />
        
        <FAQ 
          isDark={isDark} 
          onOpenNotify={() => setShowNotifyModal(true)} 
        />
        
        <Download 
          isDark={isDark} 
        />
        
        <Contact 
          isDark={isDark} 
        />
      </main>

      <Footer 
        isDark={isDark} 
        onOpenNotify={() => setShowNotifyModal(true)} 
      />

      {/* Global Notify Me early access Dialog/Modal */}
      <AnimatePresence>
        {showNotifyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md p-8 rounded-3xl border shadow-2xl relative overflow-hidden ${
                isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              {/* Sunrise accent header line */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400" />

              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className={`absolute top-4 right-4 p-2 rounded-full transition-colors cursor-pointer ${
                  isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
                aria-label="Close Modal"
                id="close-notify-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form-container"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 text-white flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/20">
                        <Sparkles className="w-6 h-6 animate-pulse" />
                      </div>
                      <h3 className={`text-2xl font-display font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Join Sehr Live Beta
                      </h3>
                      <p className={`text-xs mt-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Claim your custom handle and secure your <span className="text-orange-500 font-bold">1,000 Coins Reward</span>.
                      </p>
                    </div>

                    <form onSubmit={handleNotifySubmit} className="space-y-4">
                      {/* Email Input */}
                      <div className="space-y-1.5">
                        <label className={`text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="name@example.com"
                          value={notifyForm.email}
                          onChange={(e) => setNotifyForm({ ...notifyForm, email: e.target.value })}
                          className={`w-full p-3.5 rounded-xl border text-sm font-medium focus:border-orange-500 focus:outline-none ${
                            isDark 
                              ? 'bg-slate-950 border-white/5 text-white placeholder-slate-600' 
                              : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                          }`}
                          id="modal-email-input"
                        />
                      </div>

                      {/* Role selection toggle */}
                      <div className="space-y-1.5">
                        <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          I want to join as a:
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {['host', 'agency', 'viewer'].map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => setNotifyForm({ ...notifyForm, role })}
                              className={`py-2.5 rounded-xl text-xs font-bold border capitalize transition-colors cursor-pointer ${
                                notifyForm.role === role
                                  ? 'border-orange-500 bg-orange-500/10 text-orange-500 font-extrabold'
                                  : isDark
                                    ? 'border-white/5 bg-slate-950 text-slate-400 hover:text-slate-300'
                                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-950'
                              }`}
                              id={`role-btn-${role}`}
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Disclaimer info */}
                      <div className="p-3 bg-orange-500/5 rounded-2xl border border-orange-500/10 flex items-start gap-2.5 text-[10px] leading-snug">
                        <AlertCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                          *Emails are encrypted securely and never shared. Pre-registration guarantees coin reward on native platform downloads.
                        </span>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:opacity-95 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        id="modal-submit-btn"
                      >
                        {isLoading ? (
                          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            <Bell className="w-4 h-4" />
                            Register Beta Seat
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-6 space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto shadow-lg border border-emerald-500/20">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-1.5 max-w-sm mx-auto">
                      <h4 className="text-xl font-display font-extrabold text-emerald-400">Successfully Reserved!</h4>
                      <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Awesome! We have reserved your beta slot as a <span className="text-orange-500 font-bold capitalize">{notifyForm.role}</span>.
                      </p>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Your starting code for <span className="text-yellow-400 font-bold">1,000 Coins Reward</span> has been registered for <span className="text-white font-mono font-medium">{notifyForm.email}</span>. We will notify you instantly the minute we push native files!
                      </p>
                    </div>

                    <button
                      onClick={handleCloseModal}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm cursor-pointer hover:opacity-95"
                      id="modal-success-close-btn"
                    >
                      Awesome, Thank You!
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
