import React, { useState } from 'react';
import { Mail, Send, CheckCircle, Sparkles, Instagram, Twitter, Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactProps {
  isDark: boolean;
}

export default function Contact({ isDark }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'host', // host, agency, support, business
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsLoading(true);
    // Simulate contact form submit
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Copied "${text}" to clipboard!`);
  };

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/sehrlive', color: 'hover:text-pink-500' },
    { name: 'Twitter / X', icon: Twitter, href: 'https://twitter.com/sehrlive', color: 'hover:text-sky-400' },
    { name: 'Telegram', icon: MessageCircle, href: 'https://t.me/sehrlive', color: 'hover:text-blue-400' },
  ];

  return (
    <section id="contact" className={`py-20 md:py-28 transition-colors duration-300 relative ${
      isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-0 top-0 w-[350px] h-[350px] bg-orange-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-amber-500/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            Connect With Sehr Live
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Are you a streamer seeking a contract, an agency seeking official cooperation, or a user who needs platform support? Reach out directly using our contact cards or submission form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Contact Info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            <div className="space-y-6">
              <span className={`text-xs font-mono font-bold uppercase tracking-wider mb-2 block ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                Official Communication Hubs
              </span>

              {/* Support Email Card */}
              <div className={`p-6 rounded-3xl border relative overflow-hidden group ${
                isDark ? 'bg-slate-950/40 border-white/5' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-500 leading-none">Platform Support Helpdesk</span>
                    <h4 className={`text-lg font-display font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>support@sehr.live</h4>
                    <p className="text-xs text-slate-500">For account troubleshooting, secure payments, wallet withdrawals or coin refund questions.</p>
                    <button
                      onClick={() => handleCopy('support@sehr.live')}
                      className="text-[10px] font-bold font-mono text-orange-500 mt-2 block hover:translate-x-1 transition-transform cursor-pointer"
                      id="copy-support-email"
                    >
                      Copy Email Address →
                    </button>
                  </div>
                </div>
              </div>

              {/* Business Email Card */}
              <div className={`p-6 rounded-3xl border relative overflow-hidden group ${
                isDark ? 'bg-slate-950/40 border-white/5' : 'bg-white border-slate-200'
              } shadow-sm`}>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-500 leading-none">Business & Cooperation</span>
                    <h4 className={`text-lg font-display font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>agency@sehr.live</h4>
                    <p className="text-xs text-slate-500">For agency registrations, marketing opportunities, host recruitment programs, or local joint-venture partnerships.</p>
                    <button
                      onClick={() => handleCopy('agency@sehr.live')}
                      className="text-[10px] font-bold font-mono text-orange-500 mt-2 block hover:translate-x-1 transition-transform cursor-pointer"
                      id="copy-agency-email"
                    >
                      Copy Email Address →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Social channels bottom card */}
            <div className={`p-6 rounded-3xl border ${
              isDark ? 'bg-slate-950/40 border-white/5' : 'bg-white border-slate-200'
            } shadow-sm`}>
              <h4 className={`font-display font-bold text-sm mb-3 ${isDark ? 'text-slate-400' : 'text-slate-700'}`}>
                Follow Our Global Channels
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((sc) => {
                  const Icon = sc.icon;
                  return (
                    <a
                      key={sc.name}
                      href={sc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-2xl border transition-all hover:scale-105 ${
                        isDark 
                          ? 'border-white/5 bg-slate-950 text-slate-400 hover:bg-slate-900' 
                          : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100'
                      } ${sc.color}`}
                      aria-label={`Follow ${sc.name}`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Custom interactive form */}
          <div className="lg:col-span-7">
            <div className={`p-8 rounded-3xl border h-full flex flex-col justify-between ${
              isDark ? 'bg-slate-950/40 border-white/10' : 'bg-white border-slate-200'
            } glassmorphism shadow-lg`}>
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className={`text-xl font-display font-extrabold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Send Platform Inquiry
                      </h3>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Our corporate managers will review your application and respond within 24 business hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="What should we call you?"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full p-3 rounded-xl border text-sm font-medium focus:border-orange-500 focus:outline-none ${
                            isDark 
                              ? 'bg-slate-900 border-white/5 text-white placeholder-slate-600' 
                              : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                          }`}
                          id="contact-name"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-2">
                        <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="Your reply address..."
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full p-3 rounded-xl border text-sm font-medium focus:border-orange-500 focus:outline-none ${
                            isDark 
                              ? 'bg-slate-900 border-white/5 text-white placeholder-slate-600' 
                              : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                          }`}
                          id="contact-email"
                        />
                      </div>
                    </div>

                    {/* Role selector dropdown */}
                    <div className="space-y-2">
                      <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        Inquiry Topic
                      </label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className={`w-full p-3 rounded-xl border text-xs font-semibold focus:border-orange-500 focus:outline-none ${
                          isDark 
                            ? 'bg-slate-900 border-white/5 text-slate-300' 
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                        id="contact-role"
                      >
                        <option value="host">⭐ Streamer: Apply as official host contract</option>
                        <option value="agency">🏢 Agency: Apply for official agency partnership</option>
                        <option value="support">🛠️ User Support: Bug report or wallet billing inquiry</option>
                        <option value="business">💼 Business: Brand sponsorships or advertising</option>
                      </select>
                    </div>

                    {/* Message body */}
                    <div className="space-y-2">
                      <label className={`text-xs font-bold block ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        Inquiry Details
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="State your message or include references (social profiles, current agency listings etc.)..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full p-3 rounded-xl border text-sm font-medium focus:border-orange-500 focus:outline-none ${
                          isDark 
                            ? 'bg-slate-900 border-white/5 text-white placeholder-slate-600' 
                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                        id="contact-message"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      id="contact-submit"
                    >
                      {isLoading ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Submission
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col justify-center items-center text-center p-6 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-lg border border-emerald-500/20">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="text-xl font-display font-extrabold text-emerald-400">Submission Received!</h4>
                      <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Thank you for contacting Sehr Live! Our corporate relations manager will review your inquiry and follow up at <span className="font-mono font-medium text-orange-500">{formData.email}</span>.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', role: 'host', message: '' });
                      }}
                      className={`px-5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        isDark ? 'border-white/10 text-slate-400 hover:bg-slate-900' : 'border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                      id="contact-back-btn"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
