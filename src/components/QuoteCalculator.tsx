import React, { useState } from 'react';
import { 
  Calculator, 
  Plus, 
  Minus, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { QuoteItem } from '../types';

interface QuoteCalculatorProps {
  onQuoteSelected: (summary: string, totalGHS: number) => void;
}

const AVAILABLE_ITEMS: QuoteItem[] = [
  { id: 'flyer', title: 'Commercial Marketing Flyer', category: 'Graphic Design', priceGHS: 120, priceUSD: 10, unit: 'flyer', icon: 'Palette' },
  { id: 'certificate', title: 'Official Certificate / Letterhead', category: 'Graphic Design', priceGHS: 150, priceUSD: 12, unit: 'template', icon: 'Award' },
  { id: 'booklet', title: 'Multi-Page Catalog / Book', category: 'Graphic Design', priceGHS: 650, priceUSD: 55, unit: 'booklet', icon: 'BookOpen' },
  { id: 'sales-sheet', title: 'Daily Sales & Expense Excel Tracker', category: 'Excel Solutions', priceGHS: 150, priceUSD: 12, unit: 'workbook', icon: 'FileSpreadsheet' },
  { id: 'inventory-sheet', title: 'Automated Inventory & Margin Ledger', category: 'Excel Solutions', priceGHS: 420, priceUSD: 35, unit: 'system', icon: 'TableProperties' },
  { id: 'powerpoint', title: 'PowerPoint Business Slide Deck', category: 'Excel & Slides', priceGHS: 380, priceUSD: 30, unit: 'deck', icon: 'Presentation' },
  { id: 'ai-video', title: 'AI Promotional Video Ad (TikTok/Reel)', category: 'AI Media', priceGHS: 180, priceUSD: 15, unit: 'video', icon: 'Video' },
  { id: 'ai-photos', title: 'AI Commercial Product Mockups', category: 'AI Media', priceGHS: 250, priceUSD: 20, unit: 'set of 10', icon: 'Sparkles' },
  { id: 'security-setup', title: 'Google Workspace & Cyber Security Setup', category: 'Digital Literacy', priceGHS: 200, priceUSD: 16, unit: 'setup', icon: 'ShieldCheck' },
];

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({ onQuoteSelected }) => {
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'flyer': 1,
    'sales-sheet': 1,
  });

  const updateQuantity = (id: string, delta: number) => {
    const current = quantities[id] || 0;
    const next = Math.max(0, current + delta);
    if (next === 0) {
      const copy = { ...quantities };
      delete copy[id];
      setQuantities(copy);
    } else {
      setQuantities({ ...quantities, [id]: next });
    }
  };

  const selectedEntries = (Object.entries(quantities) as [string, number][]).filter(
    ([_, qty]) => qty > 0
  );

  const totalGHS = selectedEntries.reduce((sum: number, [id, qty]: [string, number]) => {
    const item = AVAILABLE_ITEMS.find(i => i.id === id);
    return sum + (item ? item.priceGHS * Number(qty) : 0);
  }, 0);

  const totalUSD = selectedEntries.reduce((sum: number, [id, qty]: [string, number]) => {
    const item = AVAILABLE_ITEMS.find(i => i.id === id);
    return sum + (item ? item.priceUSD * Number(qty) : 0);
  }, 0);

  // Turnaround estimate calculation
  const totalItemsCount = selectedEntries.reduce((sum: number, [_, qty]: [string, number]) => sum + Number(qty), 0);
  const estimatedDays = totalItemsCount === 0 ? 0 : totalItemsCount <= 2 ? 1 : totalItemsCount <= 4 ? 2 : 3;

  const handleApplyQuote = () => {
    const itemsSummary = selectedEntries
      .map(([id, qty]) => {
        const item = AVAILABLE_ITEMS.find(i => i.id === id);
        return `${qty}x ${item?.title}`;
      })
      .join(', ');

    const fullSummary = `Custom Bundle: ${itemsSummary} (Estimated Total: GH₵ ${totalGHS} / $${totalUSD})`;
    onQuoteSelected(fullSummary, totalGHS);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="quote-calculator" className="py-20 bg-stone-900/40 border-t border-stone-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400">
            <Calculator className="w-3.5 h-3.5" />
            <span>TRANSPARENT & INSTANT PRICING</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Interactive Project Quote Builder
          </h2>
          <p className="text-stone-300 text-sm sm:text-base">
            Select the digital deliverables your business needs and calculate instant costs in Ghana Cedis and US Dollars with zero hidden fees.
          </p>
        </div>

        {/* Calculator Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Deliverables List (8 Cols) */}
          <div className="lg:col-span-8 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">
              Choose Services & Deliverables:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AVAILABLE_ITEMS.map((item) => {
                const qty = quantities[item.id] || 0;
                const isSelected = qty > 0;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? 'bg-stone-900 border-amber-500/80 shadow-md ring-1 ring-amber-500/20'
                        : 'bg-stone-950/70 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-amber-400/90 uppercase tracking-wider">
                          {item.category}
                        </span>
                        <h4 className="font-display font-bold text-sm text-white mt-0.5">
                          {item.title}
                        </h4>
                        <div className="flex items-baseline gap-1.5 mt-1.5">
                          <span className="font-display font-extrabold text-base text-amber-400">
                            GH₵ {item.priceGHS}
                          </span>
                          <span className="text-xs text-stone-400">(${item.priceUSD} USD)</span>
                        </div>
                      </div>

                      {/* Quantity Selector Counter */}
                      <div className="flex items-center gap-2 bg-stone-950 p-1 rounded-xl border border-stone-800 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={qty === 0}
                          className="w-7 h-7 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 disabled:opacity-30 flex items-center justify-center transition-colors"
                          title="Decrease"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold text-xs text-white">
                          {qty}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold flex items-center justify-center transition-colors"
                          title="Increase"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sticky Estimate Summary Sidebar (4 Cols) */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="rounded-3xl bg-stone-950 border border-stone-800 p-6 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <h3 className="font-display font-bold text-base text-white">Quote Summary</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                  {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'} Selected
                </span>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {selectedEntries.length === 0 ? (
                  <p className="text-xs text-stone-500 italic text-center py-4">
                    No items selected yet. Click (+) on any service to calculate cost.
                  </p>
                ) : (
                  selectedEntries.map(([id, qty]: [string, number]) => {
                    const item = AVAILABLE_ITEMS.find(i => i.id === id);
                    if (!item) return null;
                    return (
                      <div key={id} className="flex items-center justify-between text-xs py-1 border-b border-stone-800/40">
                        <span className="text-stone-300 font-medium truncate max-w-[180px]">
                          {qty}x {item.title}
                        </span>
                        <span className="font-mono font-bold text-amber-400">
                          GH₵ {item.priceGHS * Number(qty)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Delivery Turnaround */}
              <div className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-stone-300">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Est. Completion:</span>
                </div>
                <span className="font-bold text-white">
                  {estimatedDays === 0 ? 'Select Items' : `${estimatedDays * 24} - ${(estimatedDays + 1) * 24} Hours`}
                </span>
              </div>

              {/* Total Calculation */}
              <div className="pt-2 border-t border-stone-800">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-stone-400">Estimated Total:</span>
                  <div className="text-right">
                    <span className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                      GH₵ {totalGHS}
                    </span>
                    <p className="text-xs text-stone-400 mt-0.5">Approx. ${totalUSD} USD</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                id="apply-quote-btn"
                onClick={handleApplyQuote}
                disabled={totalGHS === 0}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-stone-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
              >
                <span>Proceed with this Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-stone-500 text-center leading-tight">
                Locks in custom pricing. Submitting opens pre-filled inquiry form for Salifu Umar Muhsina Sugri.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
