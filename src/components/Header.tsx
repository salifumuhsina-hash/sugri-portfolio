import React, { useState } from 'react';
import { Sparkles, Menu, X, Mail, Phone, Code2, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onOpenPromptKit: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenPromptKit }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Excel Demo', href: '#excel-demo' },
    { name: 'Instant Quote', href: '#quote-calculator' },
    { name: 'Safety Audit', href: '#cyber-safety' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-stone-950/85 backdrop-blur-md border-b border-stone-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Identity */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-emerald-500 p-[2px] shadow-lg shadow-amber-500/10">
              <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center font-display font-extrabold text-lg text-amber-400 group-hover:scale-105 transition-transform">
                MS
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg sm:text-xl text-stone-100 group-hover:text-amber-400 transition-colors">
                  Muhsina Sugri
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1"></span>
                  Tamale, GH
                </span>
              </div>
              <p className="text-xs text-stone-400 hidden sm:block">Digital Specialist & Creative Designer</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-stone-300 hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              id="header-whatsapp-direct-btn"
              href="https://wa.me/233536356962?text=Hello%20Muhsina,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all"
              title="Chat on WhatsApp: 0536356962"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>053 635 6962</span>
            </a>

            <button
              id="header-prompt-kit-btn"
              onClick={onOpenPromptKit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-stone-800 text-stone-200 hover:bg-stone-700 hover:text-white border border-stone-700 transition-all shadow-sm"
              title="View Google AI Studio Master Prompt & Freelance Kit"
            >
              <Code2 className="w-3.5 h-3.5 text-amber-400" />
              <span>AI Studio Prompt Kit</span>
            </button>

            <a
              id="header-hire-btn"
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 hover:from-amber-400 hover:to-amber-500 transition-all shadow-md shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Mail className="w-4 h-4" />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="header-mobile-prompt-btn"
              onClick={onOpenPromptKit}
              className="p-2 rounded-lg bg-stone-800 text-amber-400 border border-stone-700 text-xs"
              title="AI Prompt"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              id="header-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-800/80 bg-stone-950/95 space-y-2 animate-in fade-in slide-in-from-top-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-md text-base font-medium text-stone-200 hover:bg-stone-800 hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 border-t border-stone-800 flex flex-col gap-2.5">
              <a
                id="mobile-nav-whatsapp-btn"
                href="https://wa.me/233536356962?text=Hello%20Muhsina,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp: 053 635 6962</span>
              </a>
              <button
                id="mobile-nav-prompt-kit-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPromptKit();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-stone-800 text-amber-400 border border-stone-700"
              >
                <Code2 className="w-4 h-4" />
                <span>AI Studio Master Prompt & Guide</span>
              </button>
              <a
                id="mobile-nav-contact-btn"
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-amber-500 text-stone-950 font-bold"
              >
                <Mail className="w-4 h-4" />
                <span>Send Project Inquiry</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
