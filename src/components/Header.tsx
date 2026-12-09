import React from 'react';
import { AppState } from '../types';
import { formatArabicNumber, forceArabicEastern } from '../data/defaultState';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';

interface HeaderProps {
  appState: AppState;
  displayLang?: 'en' | 'ar';
  isLightTheme?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  appState,
  displayLang,
  isLightTheme = false,
}) => {
  const makingVal = (appState.makingChargePercent ?? 2).toFixed(1).replace(/\.0$/, '');
  const makingAr = forceArabicEastern(makingVal);

  const getHeaderSurface = () => {
    if (isLightTheme || appState.selectedTheme === 'ivory-luxury') {
      return 'bg-[#F9F6F2]/96 text-[#2B060C] signage-7d-light-card';
    }
    switch (appState.selectedTheme) {
      case 'royal-emerald':
      case 'emerald-gold':
        return 'bg-gradient-to-r from-[#02201f]/96 via-[#042f2e]/96 to-[#02201f]/96 text-[#F5F3EF] signage-7d-card';
      case 'velvet-burgundy':
      case 'crimson-gold':
        return 'bg-gradient-to-r from-[#26050B]/96 via-[#340811]/96 to-[#1A0408]/96 text-[#F5F3EF] signage-7d-card';
      case 'classic-bullion':
        return 'bg-gradient-to-r from-[#1a1408]/96 via-[#261c0c]/96 to-[#140f06]/96 text-[#F5F3EF] signage-7d-card';
      case 'modern-minimalist':
        return 'bg-[#12161c]/96 text-[#F5F3EF] signage-7d-card';
      case 'rose-gold-luxury':
        return 'bg-gradient-to-r from-[#260e16]/96 via-[#381621]/96 to-[#260e16]/96 text-rose-50 signage-7d-card';
      case 'sapphire-gold':
        return 'bg-gradient-to-r from-[#26050B]/96 via-[#340811]/96 to-[#1A0408]/96 text-[#F5F3EF] signage-7d-card';
      default:
        return 'bg-gradient-to-r from-[#140D0B]/96 via-[#1B120F]/96 to-[#0E0908]/96 text-[#F5F3EF] signage-7d-card';
    }
  };

  return (
    <header
      className={`mx-2.5 mt-2 px-3.5 sm:px-6 py-2.5 rounded-2xl backdrop-blur-md flex flex-wrap md:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 z-20 relative ${getHeaderSurface()}`}
    >
      {/* Left: English Identity */}
      <div
        className={`flex flex-col min-w-0 flex-1 transition-opacity duration-300 ${
          displayLang === 'ar' ? 'opacity-75' : 'opacity-100'
        }`}
      >
        <h1
          className={`text-[clamp(0.82rem,2.6vw,1.25rem)] tracking-[0.12em] sm:tracking-[0.16em] font-editorial-serif font-bold leading-tight truncate ${
            isLightTheme ? 'text-[#2B060C]' : 'bronze-metallic-text'
          }`}
        >
          {appState.brandTitleEn}
        </h1>
        <p
          className={`text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.2em] uppercase truncate mt-0.5 ${
            isLightTheme ? 'text-[#4A0E17]/75' : 'text-[#B5A99E]'
          }`}
        >
          {appState.brandSubEn}
        </p>
      </div>

      {/* Center: Bespoke ADNEX 3D Champagne Gold Emblem + Sculpted Making Charges Pill */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div
          className={`hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full ${
            isLightTheme
              ? 'bg-[#26050B] text-[#DFC8A6] shadow-[0_8px_18px_rgba(38,5,11,0.28)]'
              : 'bg-[#0A0808]/85 text-[#DFC8A6] signage-7d-well'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
          <span className="text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase whitespace-nowrap">
            MAKING CHARGES: {makingVal}% ONLY
          </span>
          <span className="opacity-40">|</span>
          <span className="font-cairo text-[11px] font-bold whitespace-nowrap" dir="rtl">
            المصنعية {makingAr}٪ فقط
          </span>
        </div>

        {appState.shopLogoUrl && !appState.shopLogoUrl.includes('app_gold_logo') ? (
          <img
            src={appState.shopLogoUrl}
            alt="Showroom Crest Logo"
            style={{ background: 'transparent', border: 'none', borderRadius: 0 }}
            className="h-10 sm:h-12 w-auto max-w-[120px] object-contain bg-transparent border-0 rounded-none drop-shadow-[0_6px_16px_rgba(0,0,0,0.75)] shrink-0"
            referrerPolicy="no-referrer"
          />
        ) : (
          <AdnexGoldEmblem className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-[0_8px_18px_rgba(0,0,0,0.78)]" />
        )}
      </div>

      {/* Right: Arabic Identity (RTL) */}
      <div
        className={`flex flex-col items-end text-right min-w-0 flex-1 transition-opacity duration-300 ${
          displayLang === 'en' ? 'opacity-75' : 'opacity-100'
        }`}
      >
        <h2
          className={`text-[clamp(0.85rem,2.6vw,1.25rem)] font-bold leading-tight font-amiri truncate max-w-full ${
            isLightTheme ? 'text-[#2B060C]' : 'text-[#DFC8A6]'
          }`}
          dir="rtl"
        >
          {appState.brandTitleAr}
        </h2>
        <p
          className={`text-[9px] sm:text-[10px] font-cairo truncate max-w-full mt-0.5 ${
            isLightTheme ? 'text-[#4A0E17]/75' : 'text-[#B5A99E]'
          }`}
          dir="rtl"
        >
          {formatArabicNumber(appState.brandSubAr, appState.arabicNumbersFormat)}
        </p>
      </div>
    </header>
  );
};
