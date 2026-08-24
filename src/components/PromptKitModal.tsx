import React, { useState } from 'react';
import { 
  Code2, 
  Copy, 
  Check, 
  X, 
  Sparkles, 
  TrendingUp, 
  Coins, 
  MessageSquare, 
  CheckCircle2,
  FileSpreadsheet,
  Palette,
  Bot
} from 'lucide-react';
import { FREELANCE_PROMPTS, AI_STUDIO_MASTER_PROMPT } from '../data/promptKitData';

interface PromptKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromptKitModal: React.FC<PromptKitModalProps> = ({ isOpen, onClose }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'ai-studio' | 'prompts' | 'monetization'>('ai-studio');

  if (!isOpen) return null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/85 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl rounded-3xl bg-stone-900 border border-stone-700 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-stone-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>STUDENT FREELANCE & AI STUDIO BLUEPRINT</span>
            </div>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
              Google AI Studio Master Prompt & Monetization Guide
            </h3>
            <p className="text-xs text-stone-400">
              For Salifu Umar Muhsina Sugri • Prepared for local & remote freelance success.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-stone-800 pb-3">
          <button
            onClick={() => setActiveTab('ai-studio')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'ai-studio'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            1. Master AI Studio Prompt
          </button>
          <button
            onClick={() => setActiveTab('prompts')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'prompts'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            2. Freelance Prompt Arsenal
          </button>
          <button
            onClick={() => setActiveTab('monetization')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'monetization'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-stone-950 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            3. Tamale Local Earning Playbook
          </button>
        </div>

        {/* Tab 1: AI Studio Master Prompt */}
        {activeTab === 'ai-studio' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-stone-300">
                You can copy this exact prompt and paste it into Google AI Studio Build anytime to generate your complete portfolio website:
              </p>
              <button
                onClick={() => copyToClipboard(AI_STUDIO_MASTER_PROMPT, 'master-prompt')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow-md transition-colors"
              >
                {copiedId === 'master-prompt' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4 text-stone-950" />}
                <span>{copiedId === 'master-prompt' ? 'Copied Prompt!' : 'Copy Master Prompt'}</span>
              </button>
            </div>

            <div className="relative rounded-2xl bg-stone-950 border border-stone-800 p-4 sm:p-5 font-mono text-xs text-stone-300 max-h-[380px] overflow-y-auto leading-relaxed whitespace-pre-wrap selection:bg-amber-500 selection:text-stone-950">
              {AI_STUDIO_MASTER_PROMPT}
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>How to use in AI Studio:</strong> Open Google AI Studio (ai.studio/build), create a new app, paste this prompt, and hit run. The assistant will build the entire web application automatically!
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Freelance Prompts Arsenal */}
        {activeTab === 'prompts' && (
          <div className="space-y-4">
            <p className="text-xs text-stone-300">
              Use these prompts with Gemini or ChatGPT to deliver fast client work for flyers, video scripts, Excel formulas, and client pitches:
            </p>

            <div className="space-y-4">
              {FREELANCE_PROMPTS.slice(1).map((item) => (
                <div key={item.id} className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                        {item.category} • Earning Potential: {item.estimatedEarnings}
                      </span>
                      <h4 className="font-display font-bold text-sm text-white mt-0.5">
                        {item.title}
                      </h4>
                    </div>
                    <button
                      onClick={() => copyToClipboard(item.promptText, item.id)}
                      className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1 border border-stone-700 transition-colors"
                    >
                      {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <p className="text-xs text-stone-400">{item.description}</p>

                  <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 font-mono text-[11px] text-stone-300 max-h-32 overflow-y-auto whitespace-pre-wrap">
                    {item.promptText}
                  </div>

                  <p className="text-[10px] text-stone-500 italic">
                    💡 <strong>Pro Tip:</strong> {item.howToUse}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Monetization Roadmap */}
        {activeTab === 'monetization' && (
          <div className="space-y-4 text-xs text-stone-300">
            <h4 className="font-display font-bold text-base text-white">
              How Muhsina Can Make Money in Tamale with Her Digital Skills:
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Method 1 */}
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 w-fit">
                  <Palette className="w-4 h-4" />
                </div>
                <h5 className="font-bold text-white text-sm">1. Local Flyers & Menus</h5>
                <p className="text-stone-400 leading-relaxed">
                  Walk into or message 5 local restaurants, beauty salons, or event organizers in Tamale. Offer a high-quality promo flyer for GH₵ 120 - 200.
                </p>
                <p className="text-amber-400 font-bold font-mono">Goal: 5 Flyers/Week = GH₵ 600 - 1,000</p>
              </div>

              {/* Method 2 */}
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 w-fit">
                  <FileSpreadsheet className="w-4 h-4" />
                </div>
                <h5 className="font-bold text-white text-sm">2. Excel Bookkeeping Setup</h5>
                <p className="text-stone-400 leading-relaxed">
                  Help local shopkeepers and pharmacies replace lost paper notes with an automated daily sales ledger with auto-sum and profit margin formulas.
                </p>
                <p className="text-emerald-400 font-bold font-mono">Goal: 2 Shops/Week = GH₵ 800 - 1,200</p>
              </div>

              {/* Method 3 */}
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 w-fit">
                  <Bot className="w-4 h-4" />
                </div>
                <h5 className="font-bold text-white text-sm">3. AI Video Ad Packages</h5>
                <p className="text-stone-400 leading-relaxed">
                  Create 30-second vertical video ads with AI voiceover and music for Instagram & TikTok shops selling shea butter, fashion, or tech gadgets.
                </p>
                <p className="text-purple-400 font-bold font-mono">Goal: 3 Videos/Week = GH₵ 600 - 1,500</p>
              </div>
            </div>

            {/* Quick Action Plan */}
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
              <span className="font-bold text-white flex items-center gap-1.5 text-sm">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Your 7-Day Action Plan:
              </span>
              <ol className="list-decimal list-inside space-y-1.5 text-stone-300">
                <li>Share this portfolio link on your WhatsApp status and Facebook profile.</li>
                <li>Reach out to 5 local businesses in Tamale using the WhatsApp pitch template in Tab 2.</li>
                <li>Offer a free sample draft flyer or 2-minute Excel demo to build trust.</li>
                <li>Collect reviews and testimonials to showcase in your portfolio.</li>
              </ol>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
