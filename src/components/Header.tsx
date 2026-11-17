import React from 'react';
import { AppState } from '../types';
import { formatArabicNumber } from '../data/defaultState';
import appLogoImg from '../assets/images/app_gold_logo_1788750516306.jpg';

interface HeaderProps {
  appState: AppState;
}

export const Header: React.FC<HeaderProps> = ({ appState }) => {
  const getHeaderFromColor = () => {
    switch (appState.selectedTheme) {
      case 'emerald-gold': return 'from-[#042614]';
      case 'crimson-gold': return 'from-[#2f050d]';
      case 'sapphire-gold': return 'from-[#03112b]';
      case 'obsidian-gold': return 'from-[#080808]';
      case 'oman-national': return 'from-[#0a2314]';
      case 'eid-mubarak': return 'from-[#150a29]';
      case 'wedding-luxury': return 'from-[#1e1711]';
      case 'winter-frost': return 'from-[#061a33]';
      case 'summer-glow': return 'from-[#291703]';
      case 'charcoal-gold':
      default: return 'from-charcoal-800';
    }
  };

  return (
    <header className={`flex justify-between items-center px-8 py-1.5 bg-gradient-to-b ${getHeaderFromColor()} to-transparent border-b border-gold-500/35 z-10 mx-2 mt-1 rounded-t-lg`}>
      {/* English Identity */}
      <div className="flex flex-col">
        <h1 className="text-lg tracking-[0.22em] font-serif text-gold-500 leading-none mb-0.5 font-bold">
          {appState.brandTitleEn}
        </h1>
        <p className="text-[8px] tracking-[0.28em] uppercase text-gray-400 opacity-80">
          {appState.brandSubEn}
        </p>
      </div>

      {/* Centered Premium Gold Crest Logo or Custom Uploaded Shop Logo */}
      <div className="flex flex-col items-center justify-center z-20">
        <div className="flex items-center space-x-2">
          <div className="w-11 h-11 rounded-xl overflow-hidden border border-gold-500/60 bg-black p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.5)]">
            <img 
              src={appState.shopLogoUrl || appLogoImg} 
              alt="Shop Logo" 
              className="w-full h-full object-cover rounded-lg" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Arabic Identity (RTL) */}
      <div className="flex flex-col items-end text-right">
        <h1 className="text-lg font-bold text-gold-500 leading-none mb-0.5 font-cairo" dir="rtl">
          {appState.brandTitleAr}
        </h1>
        <p className="text-[8px] tracking-[0.1em] text-gray-400 opacity-80 font-cairo" dir="rtl">
          {formatArabicNumber(appState.brandSubAr, appState.arabicNumbersFormat)}
        </p>
      </div>
    </header>
  );
};
