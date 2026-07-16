import React from 'react';
import { ShieldCheck, Heart, Sparkles, Scale } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
  onOpenNotify: () => void;
}

export default function Footer({ isDark, onOpenNotify }: FooterProps) {
  const footerLinks = {
    platform: [
      { name: 'About Sehr Live', href: '#about' },
      { name: 'Ecosystem Features', href: '#features' },
      { name: 'Income Estimator', href: '#earnings' },
      { name: 'Premium Gifts', href: '#gifts' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms & Conditions', href: '#' },
      { name: 'Community Guidelines', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
    connect: [
      { name: 'Onboard as Host', href: '#earnings' },
      { name: 'Agency Partnerships', href: '#contact' },
      { name: '24/7 Live Support', href: '#contact' },
      { name: 'Beta Signup', href: '#download' },
    ]
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer className={`pt-16 pb-8 transition-colors duration-300 border-t ${
      isDark ? 'bg-slate-950 text-white border-white/5' : 'bg-white text-slate-900 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12">
          
          {/* Column 1: Logo & brand */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-orange-500 via-amber-500 to-yellow-400 p-0.5 shadow-lg">
                <div className="flex items-center justify-center w-full h-full rounded-[10px] bg-slate-950 text-orange-400 font-bold text-xl font-display">
                  S
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight leading-none bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
                  Sehr Live
                </span>
                <span className="text-[10px] tracking-widest font-mono uppercase text-slate-500">
                  Sunrise Social
                </span>
              </div>
            </a>

            <p className={`text-xs md:text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Sehr Live is a premium global streaming architecture built on speed, interactive virtual gifting, and secure host livelihoods. We connect high-fidelity talent directly to loving audiences worldwide.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-orange-500 font-mono font-semibold">
              <ShieldCheck className="w-4 h-4" /> Fully Certified Security & Protection
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div className="lg:col-span-2.5 lg:col-start-6 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-orange-500">Platform</h4>
            <ul className="space-y-2.5">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-xs md:text-sm transition-colors hover:text-orange-500 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-orange-500">Guidelines & Legal</h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`text-xs md:text-sm transition-colors hover:text-orange-500 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Connect Links */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-orange-500">Join Sehr Live</h4>
            <ul className="space-y-2.5">
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-xs md:text-sm transition-colors hover:text-orange-500 ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className={`pt-8 mt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans ${
          isDark ? 'border-white/5 text-slate-500' : 'border-slate-100 text-slate-400'
        }`}>
          <div>
            © {new Date().getFullYear()} Sehr Live Corporation. All Rights Reserved worldwide.
          </div>
          
          <div className="flex items-center gap-1.5 font-semibold text-[10px] uppercase font-mono tracking-wider">
            <span>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-orange-500 fill-current animate-pulse" />
            <span>for Streams & Creators</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
