import React from 'react';
import { AppState } from '../types';
import { formatArabicNumber, forceArabicEastern } from '../data/defaultState';

interface PricingGridProps {
  appState: AppState;
}

const UNIT_CONFIGS: Record<string, { multiplier: number; labelEn: string; labelAr: string; short: string }> = {
  Gram: { multiplier: 1, labelEn: 'Gram Rate', labelAr: 'سعر الجرام', short: 'G' },
  Ounce: { multiplier: 31.1034768, labelEn: 'Ounce Rate', labelAr: 'سعر الأونصة', short: 'Oz' },
  Pavan: { multiplier: 8, labelEn: 'Pavan (8g)', labelAr: 'سعر البافان (٨ جرام)', short: 'Pvn' },
  Sovereign: { multiplier: 8, labelEn: 'Sovereign (8g)', labelAr: 'سعر الجنيه', short: 'Sov' },
  Tola: { multiplier: 11.6638038, labelEn: 'Tola Rate (11.66g)', labelAr: 'سعر التولة', short: 'Tola' },
  KG: { multiplier: 1000, labelEn: 'Kilogram (1kg)', labelAr: 'سعر الكيلوجرام', short: 'KG' },
  'TT Bar': { multiplier: 116.638038, labelEn: 'TT Bar (10 Tola)', labelAr: 'سبائك التولة', short: 'TT' },
};

export const PricingGrid: React.FC<PricingGridProps> = ({ appState }) => {
  // We compute the 7-day average to calculate trend high/low indicator
  const sum24k = appState.chartPoints.reduce((s, x) => s + x, 0);
  const avg24k = appState.chartPoints.length > 0 ? sum24k / appState.chartPoints.length : 28.5;

  const currency = appState.selectedCurrency || 'OMR';
  let factor = 1;
  let symbolEn = 'OMR';
  let symbolAr = 'ر.ع.';
  let decimals = 3;

  if (currency === 'USD') {
    factor = appState.omrToUsdRate || 2.5974;
    symbolEn = 'USD';
    symbolAr = 'دولار';
    decimals = 2;
  } else if (currency === 'EUR') {
    factor = appState.omrToEurRate || 2.4215;
    symbolEn = 'EUR';
    symbolAr = 'يورو';
    decimals = 2;
  }

  // Active selected weight units (supports multi-select)
  const activeUnits = (appState.selectedWeightUnits && appState.selectedWeightUnits.length > 0)
    ? appState.selectedWeightUnits
    : ['Gram', 'Ounce', 'KG'];

  // Purities list (strictly 3 carats: 18K, 21K, 24K)
  const puritiesToDisplay = appState.mainPurities || ['18K', '21K', '24K'];

  const getPurityDetails = (purity: string) => {
    switch (purity) {
      case '24K': return { titleEn: '24K Gold Rate', titleAr: 'ذهب عيار ٢٤ خالص', baseVal: appState.base24, karatKey: '24' };
      case '22K': return { titleEn: '22K Gold Rate', titleAr: 'ذهب عيار ٢٢ مجوهرات', baseVal: appState.base22, karatKey: '22' };
      case '21K': return { titleEn: '21K Gold Rate', titleAr: 'ذهب عيار ٢١ مجوهرات', baseVal: appState.base21, karatKey: '21' };
      case '18K': return { titleEn: '18K Gold Rate', titleAr: 'ذهب عيار ١٨ تشكيلات', baseVal: appState.base18, karatKey: '18' };
      default: return { titleEn: `${purity} Gold Rate`, titleAr: `ذهب عيار ${purity}`, baseVal: appState.base24, karatKey: '24' };
    }
  };

  const renderPricingRow = (purityCode: string) => {
    const { titleEn, titleAr, baseVal, karatKey } = getPurityDetails(purityCode);

    const pct = appState.makingChargePercent !== undefined ? appState.makingChargePercent / 100 : 0.02;
    const makingCharge = baseVal * pct;

    const avgKarat = karatKey === '24' ? avg24k : avg24k * (parseInt(karatKey, 10) / 24);
    const isHigh = baseVal >= avgKarat;

    const gridColsClass = 
      activeUnits.length === 1 ? 'grid-cols-1' :
      activeUnits.length === 2 ? 'grid-cols-2' :
      activeUnits.length === 3 ? 'grid-cols-3' :
      activeUnits.length === 4 ? 'grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5';

    return (
      <div 
        key={purityCode}
        id={`card-${karatKey}`}
        className="flex-1 flex flex-col justify-between bg-charcoal-900/40 border-l-[4px] border-gold-500 rounded-xl px-4 py-2.5 relative hover:bg-gold-950/15 transition-all duration-300 border border-white/5 animate-entrance shadow-md my-1"
      >
        <div className="flex justify-between items-center text-xs pb-1 border-b border-white/5">
          <div className="flex items-center space-x-2.5">
            <span className="text-sm font-extrabold text-white font-sans tracking-wide">
              {titleEn}
            </span>
            <div className={`inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[8px] font-bold tracking-wider leading-none border ${
              isHigh 
                ? "bg-emerald-950/40 border-emerald-500/20 text-emerald-400" 
                : "bg-rose-950/40 border-rose-500/20 text-rose-400"
            }`}>
              <span>{isHigh ? "▲ HIGH" : "▼ LOW"}</span>
              <span className="font-cairo text-[7px] border-l border-white/10 pl-1">
                {isHigh ? "مرتفع" : "منخفض"}
              </span>
            </div>
          </div>
          <span className="font-cairo text-xs text-gray-400 font-bold" dir="rtl">
            {titleAr}
          </span>
        </div>

        <div className={`grid ${gridColsClass} gap-3 mt-2 divide-x divide-white/5`}>
          {activeUnits.map((uKey, index) => {
            const config = UNIT_CONFIGS[uKey] || { multiplier: 1, labelEn: `${uKey} Rate`, labelAr: `سعر ${uKey}`, short: uKey };
            const unitGrams = config.multiplier;

            const baseValUnit = baseVal * unitGrams;
            const convertedBase = baseValUnit * factor;
            const convertedMaking = convertedBase * pct;
            const convertedFinal = convertedBase + convertedMaking;

            return (
              <div 
                key={uKey} 
                className={`flex flex-col justify-between text-left ${index > 0 ? 'pl-2' : 'pr-2'}`}
              >
                <div className="flex flex-col space-y-0.5">
                  <span className="text-[7.5px] text-gold-400 uppercase font-extrabold tracking-wider block mb-0.5 truncate">
                    {config.labelEn} / {config.labelAr}
                  </span>
                  <div className="flex items-center space-x-1 text-[7.5px] text-gray-400">
                    <span className="uppercase text-[6px] text-gray-500 font-bold">Base:</span>
                    <span className="font-mono text-gray-300">
                      {formatArabicNumber(convertedBase.toFixed(decimals), appState.arabicNumbersFormat)} {symbolEn}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 text-[7.5px] text-gold-400 font-semibold">
                    <span className="uppercase text-[6px] text-gold-500/70 font-bold font-sans">Making:</span>
                    <span className="font-mono">
                      +{formatArabicNumber(convertedMaking.toFixed(decimals), appState.arabicNumbersFormat)} {symbolEn}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start mt-1">
                  <span className="font-mono text-[18px] sm:text-[20px] font-black text-[#f7ef8a] leading-none gold-text-glow">
                    {formatArabicNumber(convertedFinal.toFixed(decimals), appState.arabicNumbersFormat)}
                  </span>
                  <span className="text-[9.5px] text-gold-500 font-bold font-cairo mt-0.5" dir="rtl">
                    {forceArabicEastern(convertedFinal.toFixed(decimals))} {symbolAr}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="col-span-7 bg-gradient-to-b from-charcoal-950 to-black rounded-2xl border-2 border-gold-500 p-4 flex flex-col justify-between shadow-2xl relative gold-box-glow h-full min-h-[460px]">
      {/* Premium header label */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-600 to-gold-400 border border-gold-300 text-black text-[8px] font-bold uppercase px-4 py-0.5 rounded-full tracking-widest shadow-xl z-20 flex items-center space-x-1.5 animate-pulse">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
        <span className="w-[83.0469px] h-[33px] pt-[10px] text-[7px] leading-[8px] text-center font-bold [font-family:Georgia]">PRIMARY LIVE RATES / أسعار الذهب المباشرة بسلطنة عمان</span>
      </div>

      <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-3 pt-1">
        <div className="flex flex-col">
          <span className="text-xs font-serif font-bold text-gold-500 uppercase tracking-widest leading-none">
            {currency} Live Pricing
          </span>
          <span className="text-[7.5px] text-gray-400 uppercase tracking-widest mt-1">
            Boutique Muttrah Souq Rates
          </span>
        </div>
        <div className="flex flex-col items-end text-right">
          <span className="font-cairo font-black text-xs text-gold-400" dir="rtl">
            {symbolAr} ({symbolEn})
          </span>
          {/* OMR to USD and EUR exchange rates */}
          <div className="flex items-center space-x-2 text-[7px] text-gray-400 font-mono mt-0.5">
            <span>OMR/USD: {formatArabicNumber((appState.omrToUsdRate || 2.5974).toFixed(4), appState.arabicNumbersFormat)}</span>
            <span className="text-gold-500/30">|</span>
            <span>OMR/EUR: {formatArabicNumber((appState.omrToEurRate || 2.4215).toFixed(4), appState.arabicNumbersFormat)}</span>
          </div>
        </div>
      </div>

      {/* Dynamic prominent rate lines for configured purities */}
      <div className="flex-1 flex flex-col justify-between space-y-2">
        {puritiesToDisplay.map(purity => renderPricingRow(purity))}
      </div>
    </div>
  );
};
