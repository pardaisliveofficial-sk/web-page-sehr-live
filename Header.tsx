import React, { useState } from 'react';
import { Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onOpenNotify: () => void;
}

export default function Header({ isDark, setIsDark, onOpenNotify }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Earnings', href: '#earnings' },
    { name: 'Gifts', href: '#gifts' },
    { name: 'Screenshots', href: '#screenshots' },
    { name: 'Roadmap', href: '#roadmap' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isDark 
        ? 'bg-slate-950/80 text-white border-b border-white/10' 
        : 'bg-white/80 text-slate-900 border-b border-slate-200'
    } glassmorphism`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-orange-500 via-amber-500 to-yellow-400 p-0.5 shadow-lg shadow-orange-500/20">
              <div className="flex items-center justify-center w-full h-full rounded-[10px] bg-slate-950 text-orange-400 font-bold text-xl font-display">
                S
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-tight leading-none bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent group-hover:opacity-95 transition-opacity">
                Sehr Live
              </span>
              <span className={`text-[10px] tracking-widest font-mono uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Sunrise Social
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-sans text-sm font-medium transition-colors hover:text-orange-500 ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2.5 rounded-xl transition-all duration-200 border cursor-pointer hover:scale-105 active:scale-95 ${
                isDark 
                  ? 'bg-slate-900 border-white/10 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              aria-label="Toggle Theme"
              id="theme-toggle-desktop"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notify Me button */}
            <button
              onClick={onOpenNotify}
              className="relative px-5 py-2.5 rounded-xl text-sm font-semibold overflow-hidden group cursor-pointer shadow-md"
              id="notify-desktop"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400" />
              <span className="relative text-white flex items-center gap-1.5 font-display">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Notify Me
              </span>
            </button>
          </div>

          {/* Mobile menu and theme toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-lg transition-colors border ${
                isDark 
                  ? 'bg-slate-900 border-white/10 text-amber-400' 
                  : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
              aria-label="Toggle Theme Mobile"
              id="theme-toggle-mobile"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={toggleMenu}
              className={`p-2 rounded-lg transition-colors border ${
                isDark 
                  ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-white' 
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Toggle Menu"
              id="menu-toggle-mobile"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`md:hidden overflow-hidden border-t ${
              isDark ? 'bg-slate-950 border-white/10' : 'bg-white border-slate-200'
            }`}
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`block px-3 py-2.5 rounded-xl font-sans text-base font-semibold transition-colors ${
                    isDark 
                      ? 'text-slate-300 hover:bg-slate-900 hover:text-white' 
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-dashed border-slate-700/50">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenNotify();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white font-semibold font-display shadow-md shadow-orange-500/10 cursor-pointer"
                  id="notify-mobile"
                >
                  <Sparkles className="w-4 h-4" />
                  Notify Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
