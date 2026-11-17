import React from 'react';
import { User, Shield, Tv, Sparkles } from 'lucide-react';
import appLogoImg from '../assets/images/app_gold_logo_1788750516306.jpg';

interface SaaSHeaderProps {
  selectedCountry: string;
  onCountryChange: (country: string) => void;
  selectedLang: string;
  onLangChange: (lang: string) => void;
  currentView: 'saas' | 'admin' | 'signage';
  onNavigateView: (view: 'saas' | 'admin' | 'signage') => void;
}

export const COUNTRIES = [
  { code: 'OM', flag: '🇴🇲', name: 'Oman', currency: 'OMR', symbol: 'ر.ع.' },
  { code: 'AE', flag: '🇦🇪', name: 'UAE', currency: 'AED', symbol: 'د.إ' },
  { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', currency: 'SAR', symbol: 'ر.س' },
  { code: 'KW', flag: '🇰🇼', name: 'Kuwait', currency: 'KWD', symbol: 'د.ك' },
  { code: 'QA', flag: '🇶🇦', name: 'Qatar', currency: 'QAR', symbol: 'ر.ق' },
  { code: 'BH', flag: '🇧🇭', name: 'Bahrain', currency: 'BHD', symbol: 'د.ب' },
  { code: 'IN', flag: '🇮🇳', name: 'India', currency: 'INR', symbol: '₹' },
  { code: 'PK', flag: '🇵🇰', name: 'Pakistan', currency: 'PKR', symbol: 'Rs' },
  { code: 'BD', flag: '🇧🇩', name: 'Bangladesh', currency: 'BDT', symbol: '৳' },
  { code: 'ID', flag: '🇮🇩', name: 'Indonesia', currency: 'IDR', symbol: 'Rp' },
  { code: 'LK', flag: '🇱🇰', name: 'Sri Lanka', currency: 'LKR', symbol: 'Rs' },
  { code: 'NP', flag: '🇳🇵', name: 'Nepal', currency: 'NPR', symbol: 'Rs' },
  { code: 'PH', flag: '🇵🇭', name: 'Philippines', currency: 'PHP', symbol: '₱' },
  { code: 'VN', flag: '🇻🇳', name: 'Vietnam', currency: 'VND', symbol: '₫' },
  { code: 'MY', flag: '🇲🇾', name: 'Malaysia', currency: 'MYR', symbol: 'RM' },
  { code: 'SG', flag: '🇸🇬', name: 'Singapore', currency: 'SGD', symbol: 'S$' },
  { code: 'TR', flag: '🇹🇷', name: 'Turkey', currency: 'TRY', symbol: '₺' },
  { code: 'EG', flag: '🇪🇬', name: 'Egypt', currency: 'EGP', symbol: 'E£' },
  { code: 'JO', flag: '🇯🇴', name: 'Jordan', currency: 'JOD', symbol: 'JD' },
  { code: 'TH', flag: '🇹🇭', name: 'Thailand', currency: 'THB', symbol: '฿' },
  { code: 'MV', flag: '🇲🇻', name: 'Maldives', currency: 'MVR', symbol: 'Rf' },
  { code: 'KE', flag: '🇰🇪', name: 'Kenya', currency: 'KES', symbol: 'KSh' },
  { code: 'US', flag: '🇺🇸', name: 'United States', currency: 'USD', symbol: '$' },
  { code: 'GB', flag: '🇬🇧', name: 'United Kingdom', currency: 'GBP', symbol: '£' },
  { code: 'CA', flag: '🇨🇦', name: 'Canada', currency: 'CAD', symbol: 'CA$' },
  { code: 'AU', flag: '🇦🇺', name: 'Australia', currency: 'AUD', symbol: 'AU$' },
  { code: 'DE', flag: '🇩🇪', name: 'Germany', currency: 'EUR', symbol: '€' },
  { code: 'FR', flag: '🇫🇷', name: 'France', currency: 'EUR', symbol: '€' },
  { code: 'CH', flag: '🇨🇭', name: 'Switzerland', currency: 'CHF', symbol: 'CHF' },
  { code: 'ZA', flag: '🇿🇦', name: 'South Africa', currency: 'ZAR', symbol: 'R' },
];

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
  { code: 'hi', name: 'हिंदी' },
  { code: 'fr', name: 'Français' },
];

export function SaaSHeader({
  selectedCountry,
  onCountryChange,
  selectedLang,
  onLangChange,
  currentView,
  onNavigateView
}: SaaSHeaderProps) {
  // Only display header on the SaaS Landing Page
  if (currentView !== 'saas') {
    return null;
  }

  const activeCountry = COUNTRIES.find(c => c.name === selectedCountry) || COUNTRIES[0];

  return (
    <header className="bg-gradient-to-r from-[#2e1d05]/95 via-[#4a340b]/95 to-[#241603]/95 border-b border-gold-400/30 sticky top-0 z-50 backdrop-blur-md px-4 lg:px-8 py-2.5 flex items-center justify-between shadow-[0_4px_25px_rgba(0,0,0,0.4)]">
      {/* Left: Round Adnex Logo Medallion */}
      <div 
        onClick={() => onNavigateView('saas')}
        className="flex items-center space-x-3 cursor-pointer group select-none"
      >
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-gradient-to-br from-gold-100 via-amber-300 via-gold-400 to-amber-700 p-0.5 shadow-[0_0_20px_rgba(255,215,0,0.7)] group-hover:scale-105 transition-transform duration-200">
          <div className="w-full h-full bg-[#180f02] rounded-full overflow-hidden flex items-center justify-center p-0.5">
            <img 
              src={appLogoImg} 
              alt="Adnex Jewellery Signage — ADNEX Solution" 
              className="w-full h-full object-cover rounded-full drop-shadow-[0_0_8px_rgba(212,175,55,0.7)]" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Right: Country Flag and Language Selectors */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Country Selector with Flag */}
        <div className="flex items-center space-x-2 bg-[#3b2707]/90 border border-gold-400/40 rounded-lg px-2.5 py-1.5 shadow-inner">
          <div className="flex items-center space-x-1 shrink-0">
            <img 
              src={`https://flagcdn.com/w40/${activeCountry.code.toLowerCase()}.png`} 
              alt={`${activeCountry.name} flag`}
              className="w-5 h-3.5 object-cover rounded-[2px] shrink-0 border border-gold-400/40 shadow-sm"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <span className="text-sm leading-none">{activeCountry.flag}</span>
          </div>
          <select
            value={selectedCountry}
            onChange={(e) => onCountryChange(e.target.value)}
            className="bg-transparent text-xs font-bold text-gold-100 focus:outline-none cursor-pointer pr-1"
          >
            {COUNTRIES.map(c => (
              <option key={c.code} value={c.name} className="bg-[#241604] text-gold-100 font-medium">
                {c.flag} {c.name} ({c.currency})
              </option>
            ))}
          </select>
        </div>

        {/* Language Selector */}
        <div className="flex items-center space-x-1.5 bg-[#3b2707]/90 border border-gold-400/40 rounded-lg px-2.5 py-1.5 shadow-inner">
          <select
            value={selectedLang}
            onChange={(e) => onLangChange(e.target.value)}
            className="bg-transparent text-xs font-bold text-gold-100 focus:outline-none cursor-pointer pr-1"
          >
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.code} className="bg-[#241604] text-gold-100 font-medium">
                {l.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
