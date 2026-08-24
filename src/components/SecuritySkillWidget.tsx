import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ExternalLink,
  Mail,
  KeyRound,
  Eye,
  EyeOff
} from 'lucide-react';

export const SecuritySkillWidget: React.FC = () => {
  const [testPassword, setTestPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'passwords' | 'phishing' | 'gmail'>('passwords');

  // Password calculations
  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score += 25;
    if (pwd.length >= 12) score += 15;
    if (/[A-Z]/.test(pwd)) score += 20;
    if (/[0-9]/.test(pwd)) score += 20;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 20;
    return Math.min(100, score);
  };

  const strengthScore = calculateStrength(testPassword);

  const getStrengthLabel = (score: number) => {
    if (testPassword.length === 0) return { text: 'Enter a password to test', color: 'text-stone-500', bar: 'bg-stone-800' };
    if (score < 40) return { text: 'Weak (Vulnerable to brute-force)', color: 'text-rose-400', bar: 'bg-rose-500' };
    if (score < 75) return { text: 'Moderate (Add symbols & length)', color: 'text-amber-400', bar: 'bg-amber-500' };
    return { text: 'Strong & Tamper-Resistant', color: 'text-emerald-400', bar: 'bg-emerald-500' };
  };

  const strengthInfo = getStrengthLabel(strengthScore);

  return (
    <section id="cyber-safety" className="py-20 bg-stone-950 border-t border-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CYBERSECURITY & DIGITAL SAFETY MASTERCLASS</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Digital Hygiene & Account Protection
          </h2>
          <p className="text-stone-400 text-sm sm:text-base">
            Demonstrating essential digital literacy skills: strong password creation, identifying fraudulent/suspicious links, and professional email configuration (CC vs BCC).
          </p>

          {/* Sub Navigation */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab('passwords')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'passwords'
                  ? 'bg-blue-500 text-stone-950 font-bold shadow-md shadow-blue-500/20'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              Password Strength Tester
            </button>
            <button
              onClick={() => setActiveTab('phishing')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'phishing'
                  ? 'bg-blue-500 text-stone-950 font-bold shadow-md shadow-blue-500/20'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              Suspicious Link Detector
            </button>
            <button
              onClick={() => setActiveTab('gmail')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'gmail'
                  ? 'bg-blue-500 text-stone-950 font-bold shadow-md shadow-blue-500/20'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              Gmail CC vs BCC Rules
            </button>
          </div>
        </div>

        {/* Tab 1: Password Strength Simulator */}
        {activeTab === 'passwords' && (
          <div className="max-w-2xl mx-auto rounded-3xl bg-stone-900/90 border border-stone-800 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Interactive Password Security Checker
                </h3>
                <p className="text-xs text-stone-400">Test how resistant a password is against automated cracking</p>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-stone-300">
                Test a Sample Password:
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  placeholder="e.g. Tamale#2026@SavannaSecure!"
                  className="w-full bg-stone-950 border border-stone-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-stone-100 placeholder:text-stone-600 focus:outline-none pr-12 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Strength Meter Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-400">Security Score:</span>
                  <span className={`font-bold ${strengthInfo.color}`}>{strengthInfo.text}</span>
                </div>
                <div className="w-full bg-stone-950 h-2 rounded-full overflow-hidden border border-stone-800">
                  <div
                    className={`h-full transition-all duration-300 ${strengthInfo.bar}`}
                    style={{ width: `${strengthScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Checklist */}
              <div className="grid grid-cols-2 gap-2 pt-3 text-xs">
                <div className={`flex items-center gap-1.5 ${testPassword.length >= 10 ? 'text-emerald-400' : 'text-stone-500'}`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>10+ Characters</span>
                </div>
                <div className={`flex items-center gap-1.5 ${/[A-Z]/.test(testPassword) ? 'text-emerald-400' : 'text-stone-500'}`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Uppercase Letter (A-Z)</span>
                </div>
                <div className={`flex items-center gap-1.5 ${/[0-9]/.test(testPassword) ? 'text-emerald-400' : 'text-stone-500'}`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Numbers (0-9)</span>
                </div>
                <div className={`flex items-center gap-1.5 ${/[^A-Za-z0-9]/.test(testPassword) ? 'text-emerald-400' : 'text-stone-500'}`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Special Symbols (!@#$%)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Phishing Link Detector */}
        {activeTab === 'phishing' && (
          <div className="max-w-2xl mx-auto rounded-3xl bg-stone-900/90 border border-stone-800 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  How to Identify Suspicious & Fake Links
                </h3>
                <p className="text-xs text-stone-400">Classroom skill: Inspecting domain spoofing and malicious URLs</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-900/60 space-y-2">
                <span className="font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Fake / Phishing Link Example:
                </span>
                <p className="font-mono bg-stone-950 p-2.5 rounded text-rose-300 break-all">
                  http://www.gma1l-security-login.tamale-update.xyz/verify-account
                </p>
                <ul className="text-stone-300 space-y-1 list-disc list-inside pt-1">
                  <li>Notice misspelled "gma1l" with number "1"</li>
                  <li>Insecure "http://" instead of encrypted "https://"</li>
                  <li>Suspicious ending extension ".xyz" instead of official google.com</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-900/60 space-y-2">
                <span className="font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Genuine Safe Link Example:
                </span>
                <p className="font-mono bg-stone-950 p-2.5 rounded text-emerald-300 break-all">
                  https://accounts.google.com/signin/v2/identifier
                </p>
                <p className="text-stone-300">
                  Direct official root domain, valid SSL padlock, and trusted subdomains.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Gmail CC vs BCC Rules */}
        {activeTab === 'gmail' && (
          <div className="max-w-2xl mx-auto rounded-3xl bg-stone-900/90 border border-stone-800 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Gmail Professional Etiquette: CC vs BCC
                </h3>
                <p className="text-xs text-stone-400">Classroom skill: Managing business emails and recipient privacy</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                <span className="font-bold text-amber-400 font-display text-sm">
                  CC (Carbon Copy)
                </span>
                <p className="text-stone-300 leading-relaxed">
                  Used when you want to keep someone in the loop for transparency. <strong>All recipients CAN see each other’s email addresses.</strong>
                </p>
                <p className="text-stone-400 italic">
                  Example: Sending a quote to a store manager and CC-ing their finance officer.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
                <span className="font-bold text-emerald-400 font-display text-sm">
                  BCC (Blind Carbon Copy)
                </span>
                <p className="text-stone-300 leading-relaxed">
                  Used to protect client privacy when emailing multiple customers. <strong>Recipients CANNOT see anyone else on the list.</strong>
                </p>
                <p className="text-stone-400 italic">
                  Example: Sending a promotional flyer to 50 local shops in Tamale without exposing their emails to each other.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
