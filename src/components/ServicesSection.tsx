import React, { useState } from 'react';
import { CORE_SERVICES } from '../data/servicesData';
import { ServiceItem, ServiceTier } from '../types';
import { 
  Palette, 
  TableProperties, 
  Sparkles, 
  Check, 
  Clock, 
  ArrowRight, 
  Users, 
  Layers,
  ChevronRight
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceName: string, tierName: string, priceGHS: number) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>('graphic-design');
  const [currency, setCurrency] = useState<'GHS' | 'USD'>('GHS');

  const activeService = CORE_SERVICES.find(s => s.id === activeServiceId) || CORE_SERVICES[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'graphic-design':
        return <Palette className="w-5 h-5" />;
      case 'excel-data':
        return <TableProperties className="w-5 h-5" />;
      case 'ai-content':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-stone-950 border-t border-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400">
            <span>3 HIGHLY IN-DEMAND SERVICES</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Tailored Digital Solutions for Local Businesses & Creators
          </h2>
          <p className="text-stone-400 text-sm sm:text-base">
            Every service is engineered to solve immediate business problems in Tamale and Ghana: driving new customer footfall, organizing sales records, and unlocking AI automation.
          </p>

          {/* Currency Toggle */}
          <div className="pt-2 inline-flex items-center p-1 rounded-lg bg-stone-900 border border-stone-800 text-xs">
            <button
              onClick={() => setCurrency('GHS')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                currency === 'GHS'
                  ? 'bg-amber-500 text-stone-950 shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              🇬🇭 Ghana Cedis (GHS)
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                currency === 'USD'
                  ? 'bg-amber-500 text-stone-950 shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              🇺🇸 US Dollars (USD)
            </button>
          </div>
        </div>

        {/* 3 Main Service Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {CORE_SERVICES.map((service) => {
            const isSelected = service.id === activeServiceId;
            return (
              <button
                key={service.id}
                id={`service-tab-${service.id}`}
                onClick={() => setActiveServiceId(service.id)}
                className={`p-5 rounded-2xl text-left transition-all duration-300 border relative ${
                  isSelected
                    ? 'bg-stone-900 border-amber-500 shadow-xl shadow-amber-500/5 ring-1 ring-amber-500/30'
                    : 'bg-stone-900/50 hover:bg-stone-900 border-stone-800/80 hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`p-2.5 rounded-xl border ${
                      isSelected
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                        : 'bg-stone-800 text-stone-400 border-stone-700'
                    }`}
                  >
                    {getServiceIcon(service.id)}
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-stone-800 text-stone-300 border border-stone-700">
                    {service.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-white mb-1">
                  {service.title}
                </h3>
                <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed">
                  {service.tagline}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-amber-400">
                  <span>View Packages</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Service Detailed View */}
        <div className="rounded-3xl bg-stone-900/90 border border-stone-800 p-6 sm:p-8 lg:p-10 shadow-2xl">
          
          {/* Header Info */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-stone-800">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {getServiceIcon(activeService.id)}
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  {activeService.title}
                </h3>
              </div>
              <p className="text-stone-300 text-sm leading-relaxed">
                {activeService.summary}
              </p>
            </div>

            {/* Target Clients & Classroom Skills Applied */}
            <div className="lg:col-span-5 space-y-4 bg-stone-950/80 p-5 rounded-2xl border border-stone-800">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                  <Users className="w-3.5 h-3.5" />
                  <span>Ideal For Tamale & Ghanaian Clients:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeService.targetClients.map((client, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-stone-900 text-stone-300 border border-stone-800"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">
                  Skills Applied:
                </div>
                <div className="text-xs text-stone-400 space-y-1">
                  {activeService.skillsApplied.slice(0, 3).map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Packages Grid */}
          <div className="mt-8">
            <h4 className="font-display font-bold text-lg text-stone-200 mb-6">
              Select Package Tier for {activeService.title}:
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeService.tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 border relative ${
                    tier.popular
                      ? 'bg-gradient-to-b from-stone-900 to-stone-950 border-amber-500/80 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/40'
                      : 'bg-stone-950/70 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-500 text-stone-950 text-[10px] font-extrabold uppercase tracking-wide shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-display font-bold text-base text-white">{tier.name}</h5>
                      <span className="inline-flex items-center gap-1 text-[11px] text-stone-400">
                        <Clock className="w-3 h-3 text-amber-400" />
                        {tier.turnaround}
                      </span>
                    </div>

                    {/* Price Display */}
                    <div className="my-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xs text-stone-400 font-medium">
                          {currency === 'GHS' ? 'GH₵' : '$'}
                        </span>
                        <span className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                          {currency === 'GHS' ? tier.priceGHS : tier.priceUSD}
                        </span>
                        <span className="text-xs text-stone-400">/ package</span>
                      </div>
                      {currency === 'GHS' && (
                        <p className="text-[11px] text-stone-500 mt-0.5">Approx. ${tier.priceUSD} USD</p>
                      )}
                    </div>

                    <p className="text-xs text-stone-300 mb-5 leading-relaxed">
                      {tier.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2.5 pt-4 border-t border-stone-800/80 text-xs">
                      {tier.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-stone-300">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Button */}
                  <div className="pt-6 mt-6 border-t border-stone-800/60">
                    <button
                      id={`order-tier-${tier.name.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        onSelectService(activeService.title, tier.name, tier.priceGHS);
                        const contactEl = document.getElementById('contact');
                        if (contactEl) {
                          contactEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                        tier.popular
                          ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md shadow-amber-500/20'
                          : 'bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-700'
                      }`}
                    >
                      <span>Choose {tier.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
