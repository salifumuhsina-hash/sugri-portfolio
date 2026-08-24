import React from 'react';
import { Mail, MapPin, Sparkles, Heart, ArrowUp, Code2, Phone, MessageSquare } from 'lucide-react';

interface FooterProps {
  onOpenPromptKit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPromptKit }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="portfolio-footer" className="bg-stone-950 border-t border-stone-850 pt-16 pb-12 text-stone-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-850">
          
          {/* Col 1: Identity (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-emerald-500 p-[2px]">
                <div className="w-full h-full bg-stone-950 rounded-[10px] flex items-center justify-center font-display font-extrabold text-amber-400 text-base">
                  MS
                </div>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white block">
                  Salifu Umar Muhsina Sugri
                </span>
                <span className="text-xs text-stone-400">Digital Specialist & Creative Designer</span>
              </div>
            </div>
            <p className="text-stone-400 leading-relaxed max-w-sm">
              Providing commercial graphic design, Excel data automation & bookkeeping, and AI content creation for businesses in Tamale, Ghana and worldwide.
            </p>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2 text-stone-300 text-xs">
                <MapPin className="w-4 h-4 text-red-400" />
                <span>Tamale, Northern Region, Ghana</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold">
                <Phone className="w-4 h-4 text-emerald-400" />
                <a href="tel:+233536356962" className="hover:underline">053 635 6962</a>
                <span>•</span>
                <a 
                  href="https://wa.me/233536356962?text=Hello%20Muhsina,%20I%20would%20like%20to%20discuss%20a%20project." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline text-emerald-400"
                >
                  WhatsApp Ready
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: In-Demand Services (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-sm text-stone-200 uppercase tracking-wider">
              Core Digital Services
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  1. Commercial Graphic Design & Flyers
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  2. Business Excel Automation & Ledgers
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  3. AI Content Creation & Video Promos
                </a>
              </li>
              <li>
                <a href="#excel-demo" className="hover:text-emerald-400 transition-colors">
                  • Interactive Excel Calculator Demo
                </a>
              </li>
              <li>
                <a href="#cyber-safety" className="hover:text-blue-400 transition-colors">
                  • Password & Cyber Hygiene Checker
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Connect & Freelance Tools (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm text-stone-200 uppercase tracking-wider">
              Connect & Resources
            </h4>
            <div className="space-y-2.5">
              <a
                href="https://wa.me/233536356962?text=Hello%20Muhsina,%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors text-xs w-full font-semibold"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp: 053 635 6962</span>
              </a>

              <a
                href="mailto:salifumuhsina@gmail.com"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-850 text-stone-200 border border-stone-800 transition-colors text-xs w-full"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="truncate">salifumuhsina@gmail.com</span>
              </a>

              <button
                id="footer-prompt-kit-btn"
                onClick={onOpenPromptKit}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-850 text-amber-400 border border-stone-800 transition-colors text-xs w-full font-semibold"
              >
                <Code2 className="w-4 h-4" />
                <span>AI Studio Master Prompt</span>
              </button>

              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-stone-400 hover:text-white transition-colors text-xs pt-2"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
          <p>© {new Date().getFullYear()} Salifu Umar Muhsina Sugri. All rights reserved.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Built with precision for Ghanaian businesses & global clients</span>
            <span>🇬🇭</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
