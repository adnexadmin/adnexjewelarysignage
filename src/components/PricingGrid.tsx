import React from 'react';
import { AppState } from '../types';
import { formatArabicNumber, forceArabicEastern } from '../data/defaultState';
import { Scale } from 'lucide-react';

interface PricingGridProps {
  appState: AppState;
  onSelectWeightUnit?: (unit: string) => void;
  displayLang?: 'en' | 'ar';
  isLightTheme?: boolean;
}

export const UNIT_CONFIGS: Record<
  string,
  { multiplier: number; labelEn: string; labelAr: string; short: string }
> = {
  Gram: { multiplier: 1, labelEn: 'Gram', labelAr: 'غرام', short: '1g' },
  Tola: { multiplier: 11.6638038, labelEn: 'Tola', labelAr: 'تولة', short: '11.66g' },
  Ounce: { multiplier: 31.1034768, labelEn: 'Ounce', labelAr: 'أونصة', short: '31.10g' },
  Pound: { multiplier: 8, labelEn: 'Pound', labelAr: 'جنيه', short: '8g' },
  KG: { multiplier: 1000, labelEn: 'KG', labelAr: 'كيلوغرام', short: '1kg' },
  Pavan: { multiplier: 8, labelEn: 'Pavan', labelAr: 'بافان', short: '8g' },
  Sovereign: { multiplier: 8, labelEn: 'Sovereign', labelAr: 'سفرن', short: '8g' },
  'TT Bar': { multiplier: 116.638038, labelEn: 'TT Bar', labelAr: 'سبائك تولة', short: '10 Tola' },
};

const QUICK_UNIT_PILLS = ['Gram', 'Tola', 'Ounce', 'Pound', 'KG'] as const;

export const PricingGrid: React.FC<PricingGridProps> = ({
  appState,
  onSelectWeightUnit,
  displayLang,
  isLightTheme = false,
}) => {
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

  const activeSingleUnit = appState.weightUnit || 'Gram';
  const activeUnitConfig = UNIT_CONFIGS[activeSingleUnit] || UNIT_CONFIGS.Gram;

  const puritiesToDisplay =
    appState.mainPurities && appState.mainPurities.length > 0
      ? appState.mainPurities
      : (['24K', '22K', '21K', '18K'] as const);

  const getPurityDetails = (purity: string) => {
    switch (purity) {
      case '24K':
        return { titleEn: '24K PURE GOLD', titleAr: 'ذهب عيار ٢٤ خالص', tag: '999.9', baseVal: appState.base24, karatKey: '24' };
      case '22K':
        return { titleEn: '22K JEWELLERY', titleAr: 'ذهب عيار ٢٢ مجوهرات', tag: '916', baseVal: appState.base22, karatKey: '22' };
      case '21K':
        return { titleEn: '21K TRADITIONAL', titleAr: 'ذهب عيار ٢١ تراثي', tag: '875', baseVal: appState.base21, karatKey: '21' };
      case '18K':
        return { titleEn: '18K DESIGNER', titleAr: 'ذهب عيار ١٨ عصري', tag: '750', baseVal: appState.base18, karatKey: '18' };
      default:
        return { titleEn: `${purity} GOLD`, titleAr: `ذهب عيار ${purity}`, tag: purity, baseVal: appState.base24, karatKey: '24' };
    }
  };

  const secondaryUnits = (
    appState.selectedWeightUnits && appState.selectedWeightUnits.length > 0
      ? appState.selectedWeightUnits
      : ['Gram', 'Tola', 'Ounce']
  )
    .filter((u) => u !== activeSingleUnit)
    .slice(0, 2);

  const pct = (appState.makingChargePercent ?? 2) / 100;

  return (
    <div
      className={`w-full min-w-0 rounded-2xl p-3 sm:p-4 flex flex-col justify-between h-full relative transition-all ${
        isLightTheme
          ? 'bg-[#F2ECE4] signage-7d-light-card'
          : 'bg-gradient-to-b from-[#17110E]/96 to-[#0E0A09]/96 signage-7d-card'
      }`}
    >
      {/* Top Bar: Header Title + Interactive Weight Unit Switcher (Borderless & Fluid Wrapping) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399] shrink-0" />
          <div className="flex flex-col leading-tight min-w-0">
            <span
              className={`text-xs sm:text-sm font-editorial-serif font-bold tracking-wider uppercase truncate ${
                isLightTheme ? 'text-[#2B060C]' : 'text-[#DFC8A6]'
              }`}
            >
              {displayLang === 'ar'
                ? `أسعار الذهب المباشرة (${symbolAr})`
                : `${currency} Live Gold Rates`}
            </span>
            <span
              className={`text-[9.5px] font-mono truncate ${
                isLightTheme ? 'text-[#4A0E17]/75' : 'text-[#B5A99E]'
              }`}
            >
              1 OMR = {(appState.omrToUsdRate || 2.5974).toFixed(4)} USD • Base + {(pct * 100).toFixed(1)}% Making
            </span>
          </div>
        </div>

        {/* Interactive Weight Unit Switcher Pills (Zero Borders, Recessed 7D Well) */}
        <div
          className={`flex flex-wrap items-center gap-1 p-1 rounded-full ${
            isLightTheme ? 'bg-[#E5DEC9] signage-7d-light-well' : 'bg-[#090606] signage-7d-well'
          }`}
        >
          <Scale className="w-3 h-3 text-[#C8AD88] mx-1 shrink-0" />
          {QUICK_UNIT_PILLS.map((unit) => {
            const isActive = activeSingleUnit === unit;
            return (
              <button
                key={unit}
                type="button"
                onClick={() => onSelectWeightUnit?.(unit)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? isLightTheme
                      ? 'bg-[#26050B] text-[#DFC8A6] shadow-md'
                      : 'pill-7d-recessed-active text-[#DFC8A6]'
                    : isLightTheme
                      ? 'text-[#2B060C]/75 hover:bg-white/60'
                      : 'pill-7d-extruded'
                }`}
              >
                {unit}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7D Tactile Neumorphic Cards Grid for 24K, 22K, 21K, 18K (Zero Border Lines) */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
        {puritiesToDisplay.map((purityCode) => {
          const { titleEn, titleAr, tag, baseVal, karatKey } = getPurityDetails(purityCode);
          const avgKarat = karatKey === '24' ? avg24k : avg24k * (parseInt(karatKey, 10) / 24);
          const isHigh = baseVal >= avgKarat;

          const convertedBase = baseVal * activeUnitConfig.multiplier * factor;
          const convertedMaking = convertedBase * pct;
          const convertedFinal = convertedBase + convertedMaking;

          const isFlagship24 = purityCode === '24K';

          return (
            <div
              key={purityCode}
              id={`card-${karatKey}`}
              className={`rounded-2xl p-3.5 flex flex-col justify-between relative overflow-hidden transition-all duration-300 min-w-0 ${
                isLightTheme
                  ? 'bg-[#F9F6F2] signage-7d-light-card'
                  : isFlagship24
                    ? 'bg-gradient-to-br from-[#26050B]/92 via-[#1B090A]/96 to-[#110A09]/98 signage-7d-card'
                    : 'bg-gradient-to-br from-[#1C1411]/95 to-[#100B0A]/98 signage-7d-card'
              }`}
            >
              {/* Top Row: Purity Title EN/AR + Fineness + High/Low */}
              <div className="flex items-start justify-between gap-2 min-w-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-sm sm:text-base font-extrabold tracking-wide ${
                        isLightTheme ? 'text-[#2B060C]' : 'text-[#F5F3EF]'
                      }`}
                    >
                      {purityCode}
                    </span>
                    <span
                      className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        isLightTheme
                          ? 'bg-[#4A0E17]/10 text-[#4A0E17]'
                          : 'bg-[#0A0706] text-[#DFC8A6] signage-7d-well'
                      }`}
                    >
                      {tag}
                    </span>
                  </div>
                  <span
                    className={`block text-[9.5px] uppercase tracking-widest mt-0.5 truncate ${
                      isLightTheme ? 'text-[#4A0E17]/75' : 'text-[#B5A99E]'
                    }`}
                  >
                    {displayLang === 'ar' ? titleAr : titleEn}
                  </span>
                </div>

                <div className="flex flex-col items-end shrink-0">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8.5px] font-bold tracking-wider ${
                      isHigh
                        ? isLightTheme
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-emerald-950/80 text-emerald-300'
                        : isLightTheme
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-rose-950/80 text-rose-300'
                    }`}
                  >
                    {isHigh ? '▲ HIGH' : '▼ LOW'}
                  </span>
                  <span
                    className={`font-cairo text-[10px] font-bold mt-1 ${
                      isLightTheme ? 'text-[#4A0E17]/85' : 'text-[#C8AD88]'
                    }`}
                    dir="rtl"
                  >
                    {titleAr}
                  </span>
                </div>
              </div>

              {/* Main Primary Price Display (Recessed 7D Well + Fluid Clamp Typography) */}
              <div
                className={`my-2.5 rounded-2xl px-3 py-2.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 min-w-0 ${
                  isLightTheme
                    ? 'bg-[#ECE6DC] signage-7d-light-well'
                    : 'bg-[#090606] signage-7d-well'
                }`}
              >
                <div className="flex items-baseline gap-1.5 min-w-0">
                  <span
                    className={`font-mono tabular-nums text-[clamp(1.1rem,3.6vw,1.65rem)] font-black leading-none tracking-tight whitespace-nowrap ${
                      isLightTheme ? 'text-[#2B060C]' : 'bronze-metallic-text'
                    }`}
                  >
                    {formatArabicNumber(convertedFinal.toFixed(decimals), appState.arabicNumbersFormat)}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase whitespace-nowrap ${
                      isLightTheme ? 'text-[#4A0E17]/75' : 'text-[#C8AD88]'
                    }`}
                  >
                    {symbolEn}/{activeUnitConfig.short}
                  </span>
                </div>
                <span
                  className={`font-cairo text-xs font-bold tabular-nums whitespace-nowrap ${
                    isLightTheme ? 'text-[#2B060C]/80' : 'text-[#DFC8A6]/85'
                  }`}
                  dir="rtl"
                >
                  {forceArabicEastern(convertedFinal.toFixed(decimals))} {symbolAr}
                </span>
              </div>

              {/* Footer Breakdown: Base + Making + Secondary Unit */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 text-[9.5px] font-mono tabular-nums pt-1 ${
                  isLightTheme ? 'text-[#4A0E17]/80' : 'text-[#B5A99E]'
                }`}
              >
                <span>
                  Base:{' '}
                  <strong className={isLightTheme ? 'text-[#2B060C]' : 'text-[#F5F3EF]'}>
                    {formatArabicNumber(convertedBase.toFixed(decimals), appState.arabicNumbersFormat)}
                  </strong>
                </span>
                <span>
                  MC:{' '}
                  <strong className={isLightTheme ? 'text-[#4A0E17]' : 'text-[#DFC8A6]'}>
                    +{formatArabicNumber(convertedMaking.toFixed(decimals), appState.arabicNumbersFormat)}
                  </strong>
                </span>
                {secondaryUnits[0] && (
                  <span className="hidden xl:inline truncate max-w-[115px]">
                    {secondaryUnits[0]}:{' '}
                    <strong className={isLightTheme ? 'text-[#2B060C]' : 'text-[#F5F3EF]'}>
                      {formatArabicNumber(
                        (
                          baseVal *
                          (UNIT_CONFIGS[secondaryUnits[0]]?.multiplier || 1) *
                          factor *
                          (1 + pct)
                        ).toFixed(decimals),
                        appState.arabicNumbersFormat
                      )}
                    </strong>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Multi-Metal Live Strip: Silver (999, 925) & Rose Gold (22K, 18K) — Zero Borders 7D Wells */}
      {(() => {
        const silver999Base = appState.base24 / 81.5;
        const multiMetals = [
          {
            id: 'ag-999',
            labelEn: 'SILVER 999',
            labelAr: 'فضة ٩٩٩',
            accentClass: isLightTheme ? 'text-slate-700' : 'text-slate-200',
            dotClass: 'bg-slate-300',
            val: silver999Base * activeUnitConfig.multiplier * factor * (1 + pct),
          },
          {
            id: 'ag-925',
            labelEn: 'SILVER 925',
            labelAr: 'فضة ٩٢٥',
            accentClass: isLightTheme ? 'text-slate-600' : 'text-slate-300',
            dotClass: 'bg-slate-400',
            val: silver999Base * 0.925 * activeUnitConfig.multiplier * factor * (1 + pct),
          },
          {
            id: 'rg-22k',
            labelEn: 'ROSE GOLD 22K',
            labelAr: 'ذهب وردي ٢٢',
            accentClass: isLightTheme ? 'text-[#8F4A4A]' : 'text-[#EAB8A8]',
            dotClass: 'bg-[#E5A998]',
            val: appState.base22 * 1.012 * activeUnitConfig.multiplier * factor * (1 + pct),
          },
          {
            id: 'rg-18k',
            labelEn: 'ROSE GOLD 18K',
            labelAr: 'ذهب وردي ١٨',
            accentClass: isLightTheme ? 'text-[#8F4A4A]' : 'text-[#EAB8A8]',
            dotClass: 'bg-[#D99582]',
            val: appState.base18 * 1.028 * activeUnitConfig.multiplier * factor * (1 + pct),
          },
        ];

        return (
          <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0 min-w-0">
            {multiMetals.map((metal) => (
              <div
                key={metal.id}
                className={`rounded-xl px-2.5 py-2 flex flex-col justify-between min-w-0 ${
                  isLightTheme ? 'bg-[#ECE6DC] signage-7d-light-well' : 'bg-[#090606] signage-7d-well'
                }`}
              >
                <div className="flex items-center justify-between gap-1 min-w-0">
                  <span className="inline-flex items-center gap-1 min-w-0">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${metal.dotClass}`} />
                    <span className={`text-[8.5px] font-bold uppercase tracking-wider truncate ${metal.accentClass}`}>
                      {displayLang === 'ar' ? metal.labelAr : metal.labelEn}
                    </span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-1 mt-1 font-mono tabular-nums min-w-0">
                  <span
                    className={`text-xs sm:text-sm font-extrabold truncate ${
                      isLightTheme ? 'text-[#2B060C]' : 'text-[#F5F3EF]'
                    }`}
                  >
                    {formatArabicNumber(metal.val.toFixed(decimals), appState.arabicNumbersFormat)}
                  </span>
                  <span className="text-[8px] font-semibold opacity-70 shrink-0">
                    {symbolEn}/{activeUnitConfig.short}
                  </span>
                </div>
              </div>
            ))}
          </div>
        );
      })()}
    </div>
  );
};
