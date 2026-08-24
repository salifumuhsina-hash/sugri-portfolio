import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Mail, 
  Phone,
  FileSpreadsheet, 
  Palette, 
  Bot, 
  ShieldCheck,
  TrendingUp,
  Download,
  Share2
} from 'lucide-react';

interface HeroProps {
  onOpenPromptKit: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPromptKit }) => {
  return (
    <section id="hero-section" className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] pointer-events-none rounded-full"></div>
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/10 blur-[120px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-800/90 border border-stone-700/80 text-xs text-stone-300 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-amber-400">SALIFU UMAR MUHSINA SUGRI</span>
              <span className="text-stone-500">•</span>
              <span className="flex items-center gap-1 text-stone-300">
                <MapPin className="w-3 h-3 text-red-400" /> Tamale, Northern Region, Ghana
              </span>
            </div>

            {/* Main Value Proposition Headline */}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.15]">
              Empowering Local Businesses with{' '}
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                High-Impact Design
              </span>
              , Excel Automation & AI.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
              I specialize in 3 high-demand digital services for shops, schools, restaurants, and agribusinesses in Tamale and beyond: 
              <strong className="text-amber-300 font-medium"> Eye-Catching Commercial Flyers</strong>, 
              <strong className="text-emerald-300 font-medium"> Automated Sales & Inventory Excel Sheets</strong>, and 
              <strong className="text-purple-300 font-medium"> AI Video Promos & Content Setup</strong>.
            </p>

            {/* Quick Competency Tags from Class */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-stone-400">
              <span className="px-2.5 py-1 rounded-md bg-stone-800/80 border border-stone-700/50 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-amber-400" /> Flyers & Certificates
              </span>
              <span className="px-2.5 py-1 rounded-md bg-stone-800/80 border border-stone-700/50 flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Excel Formulas & Autofill
              </span>
              <span className="px-2.5 py-1 rounded-md bg-stone-800/80 border border-stone-700/50 flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-purple-400" /> AI Video & Music Prompts
              </span>
              <span className="px-2.5 py-1 rounded-md bg-stone-800/80 border border-stone-700/50 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Cyber & Email Safety
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
              <a
                id="hero-cta-quote"
                href="#quote-calculator"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-base shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Calculate Instant Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-cta-portfolio"
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 text-stone-100 font-semibold text-base border border-stone-700 transition-all hover:scale-[1.02]"
              >
                <span>Explore Sample Work</span>
              </a>

              <button
                id="hero-cta-prompt-kit"
                onClick={onOpenPromptKit}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/50 text-purple-300 hover:text-purple-200 font-semibold text-sm border border-purple-800/50 transition-all"
                title="Open AI Studio Master Prompt & Freelance Business Guide"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>AI Prompt Kit</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-stone-800/80">
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-white">24-48h</p>
                <p className="text-xs text-stone-400">Fast Turnaround</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-amber-400">GHS 120+</p>
                <p className="text-xs text-stone-400">Affordable Packages</p>
              </div>
              <div>
                <p className="font-display font-bold text-xl sm:text-2xl text-emerald-400">100%</p>
                <p className="text-xs text-stone-400">Client Satisfaction</p>
              </div>
            </div>

          </div>

          {/* Interactive Feature Hero Card / Showcase Preview */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Ghanaian Cultural Trim Accent Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 rounded-3xl blur-md opacity-30 group-hover:opacity-60 transition duration-1000"></div>

              <div className="relative rounded-2xl bg-stone-950 border border-stone-800 p-6 shadow-2xl space-y-5">
                
                {/* Card Header with Profile Info */}
                <div className="flex items-center justify-between border-b border-stone-800/80 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-emerald-500 p-0.5 shadow-md">
                        <div className="w-full h-full bg-stone-900 rounded-full flex items-center justify-center font-display font-bold text-amber-400 text-xl">
                          MS
                        </div>
                      </div>
                      <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-stone-950"></span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white">Muhsina Sugri</h3>
                      <p className="text-xs text-stone-400">Digital Solutions Specialist</p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-emerald-400 font-semibold font-mono">
                        <Phone className="w-3 h-3 text-emerald-400" />
                        <span>053 635 6962</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href="https://wa.me/233536356962?text=Hello%20Muhsina,%20I%20would%20like%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-colors"
                      title="Chat on WhatsApp (0536356962)"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <a
                      href="mailto:salifumuhsina@gmail.com"
                      className="p-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-amber-400 border border-stone-800 transition-colors"
                      title="Send Email (salifumuhsina@gmail.com)"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Service Snapshot Chips */}
                <div className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    3 Core In-Demand Services:
                  </div>

                  {/* Service 1 Mini */}
                  <a href="#services" className="block p-3 rounded-xl bg-stone-900/90 hover:bg-stone-850 border border-stone-800 hover:border-amber-500/40 transition-all group">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
                        <Palette className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-stone-200 group-hover:text-amber-400 transition-colors">
                            Commercial Flyers & Brand Assets
                          </h4>
                          <span className="text-[10px] font-semibold text-amber-400">From GHS 120</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Event posters, restaurant menus, official certificates with Ghana seal & book covers.
                        </p>
                      </div>
                    </div>
                  </a>

                  {/* Service 2 Mini */}
                  <a href="#services" className="block p-3 rounded-xl bg-stone-900/90 hover:bg-stone-850 border border-stone-800 hover:border-emerald-500/40 transition-all group">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition-transform">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-stone-200 group-hover:text-emerald-400 transition-colors">
                            Excel Automation & Bookkeeping
                          </h4>
                          <span className="text-[10px] font-semibold text-emerald-400">From GHS 150</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Autofill sales trackers, inventory margin formulas, business letters & presentations.
                        </p>
                      </div>
                    </div>
                  </a>

                  {/* Service 3 Mini */}
                  <a href="#services" className="block p-3 rounded-xl bg-stone-900/90 hover:bg-stone-850 border border-stone-800 hover:border-purple-500/40 transition-all group">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-105 transition-transform">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-stone-200 group-hover:text-purple-400 transition-colors">
                            AI Video Promos & Content Setup
                          </h4>
                          <span className="text-[10px] font-semibold text-purple-400">From GHS 180</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Viral TikTok/Reel ads, AI voiceovers, creator profile setups & cybersecurity audits.
                        </p>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Direct Contact Banner */}
                <div className="pt-2">
                  <a
                    id="hero-card-contact-btn"
                    href="#contact"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs hover:from-amber-400 hover:to-amber-500 transition-all shadow-md"
                  >
                    <span>Request Custom Quote / Send Email</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
