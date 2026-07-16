import React, { useState } from 'react';
import { Search, Plus, Minus, HelpCircle, ArrowRight } from 'lucide-react';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface FAQProps {
  isDark: boolean;
  onOpenNotify: () => void;
}

export default function FAQ({ isDark, onOpenNotify }: FAQProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>('faq-1'); // Open first by default

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className={`py-20 md:py-28 transition-colors duration-300 relative ${
      isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Decorative Blur Backgrounds */}
      <div className="absolute right-0 top-0 w-[350px] h-[350px] bg-orange-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-amber-500/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-sm font-mono font-bold uppercase tracking-widest text-orange-500 mb-3 block">
            Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Got questions about host payouts, agency contracts, or coin top-ups? We have got you covered. Search below for instant answers.
          </p>
        </div>

        {/* Live FAQ Search Bar */}
        <div className="mb-10 relative">
          <div className={`flex items-center gap-3.5 px-5 py-4 rounded-2xl border transition-all ${
            isDark 
              ? 'bg-slate-950/60 border-white/5 focus-within:border-orange-500/50' 
              : 'bg-white border-slate-200 focus-within:border-orange-500/40 shadow-sm'
          }`}>
            <Search className="w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm font-medium bg-transparent border-none outline-none text-slate-100 placeholder-slate-500 focus:ring-0 focus:outline-none"
              id="faq-search"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-slate-500 hover:text-slate-300 cursor-pointer"
                id="clear-faq-search"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'border-orange-500/30 bg-gradient-to-tr from-orange-500/5 via-amber-500/5 to-transparent'
                        : isDark
                          ? 'border-white/5 bg-slate-950/40 hover:bg-slate-950/80'
                          : 'border-slate-200 bg-white hover:bg-slate-50/80 shadow-sm'
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                      id={`faq-btn-${faq.id}`}
                    >
                      <span className={`font-display font-bold text-base md:text-lg pr-4 ${
                        isOpen 
                          ? 'text-orange-500' 
                          : isDark ? 'text-slate-100 hover:text-white' : 'text-slate-800 hover:text-slate-950'
                      }`}>
                        {faq.question}
                      </span>
                      <div className={`p-1 rounded-lg border shrink-0 transition-colors ${
                        isOpen 
                          ? 'border-orange-500 bg-orange-500/10 text-orange-500' 
                          : 'border-slate-700/50 dark:border-white/15 text-slate-400'
                      }`}>
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className={`px-6 pb-6 text-sm md:text-base leading-relaxed ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}>
                            <div className="h-px bg-slate-700/40 dark:bg-white/10 mb-4" />
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-12">
                <HelpCircle className="w-12 h-12 text-slate-500 mx-auto mb-4 animate-bounce" />
                <h3 className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  No Answers Found
                </h3>
                <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                  We could not find anything matching "{searchQuery}". Try searching general keywords like "earn" or "gifts".
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive CTA bottom banner */}
        <div className={`mt-14 p-8 rounded-3xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
          isDark ? 'bg-slate-950/40 border-white/10' : 'bg-white border-slate-200'
        } glassmorphism shadow-lg`}>
          <div className="text-center md:text-left space-y-1">
            <h3 className={`font-display font-extrabold text-lg md:text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Have More Specific Questions?
            </h3>
            <p className={`text-xs md:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Our 24/7 client relations team is ready to assist with host onboarding, VIP questions, or business inquiries.
            </p>
          </div>
          <button
            onClick={onOpenNotify}
            className="w-full md:w-auto px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-center gap-2 group cursor-pointer hover:opacity-95"
            id="faq-cta-ask"
          >
            Ask Our Support Team
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
