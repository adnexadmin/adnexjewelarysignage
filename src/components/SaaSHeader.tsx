import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';

interface SaaSHeaderProps {
  selectedCountry?: string;
  onCountryChange?: (country: string) => void;
  selectedLang: string;
  onLangChange: (lang: string) => void;
  currentView: 'saas' | 'admin' | 'signage';
  onNavigateView: (view: 'saas' | 'admin' | 'signage') => void;
  onOpenPortal?: () => void;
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
  { code: 'en', name: 'EN' },
  { code: 'ar', name: 'AR' },
];

export function SaaSHeader({
  selectedLang,
  onLangChange,
  currentView,
  onNavigateView,
  onOpenPortal,
}: SaaSHeaderProps) {
  if (currentView !== 'saas') {
    return null;
  }

  const isAr = selectedLang === 'ar';

  return (
    <header className="saas-no-outlines sticky top-0 z-50 w-full max-w-full overflow-x-clip bg-[#120205]/92 backdrop-blur-xl shadow-[0_18px_42px_rgba(0,0,0,0.75)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Left: Pure Borderless Die-Cut 3D Champagne Gold ADNEX Sticker Crest + Serif Title */}
        <button
          type="button"
          onClick={() => {
            onNavigateView('saas');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer group min-w-0 flex-1 bg-transparent border-0 rounded-none text-left"
        >
          <AdnexGoldEmblem className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 group-hover:scale-105 transition-transform drop-shadow-[0_6px_14px_rgba(0,0,0,0.82)]" />
          <span className="font-editorial-serif font-semibold text-[13px] xs:text-sm sm:text-lg tracking-[0.08em] sm:tracking-[0.18em] text-[#F5F3EF] truncate block">
            {isAr ? (
              <span className="font-amiri tracking-normal text-base sm:text-xl text-[#D4AF37]">
                أدنيكس للمجوهرات
              </span>
            ) : (
              'ADNEX JEWELLERY'
            )}
          </span>
        </button>

        {/* Right: Compact 7D EN / AR Toggle + Circular Arrow Portal Button (Zero Mobile Clipping) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center gap-0.5 sm:gap-1 rounded-full surface-7d-well p-1 shrink-0"
          >
            {LANGUAGES.map((l) => {
              const active = selectedLang === l.code;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => onLangChange(l.code)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3.5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider sm:tracking-widest transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                  }`}
                >
                  {l.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenPortal?.()}
            aria-label={isAr ? 'الدخول إلى بوابة المعرض' : 'Open Showroom Login & Sign-Up Portal'}
            title={isAr ? 'بوابة المعرض' : 'Showroom Portal'}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full btn-champagne-bronze flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer shrink-0"
          >
            <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
