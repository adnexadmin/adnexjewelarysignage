import React, { useState } from 'react';
import {
  TrendingUp,
  Watch,
  Sparkles,
  ArrowUpRight,
  RotateCw,
  MessageSquare,
  Mail,
  Check,
  Maximize2,
  Coins,
} from 'lucide-react';
import { SignageThemeId } from '../types';
import { ActiveFxInfo } from './AgencyDigitalSuite';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';
import silverAtelierImg from '../assets/images/silver_atelier_999_925_showcase_1796807851581.jpg';
import luxuryWomensWatchImg from '../assets/images/luxury_womens_watch_emerald_gold_1796807866108.jpg';
import luxuryWatchDialImg from '../assets/images/luxury_mens_watch_royal_sapphire_1796807854240.jpg';
import ladyEditorialVelvetGoldImg from '../assets/images/lady_editorial_velvet_gold_1796809778892.jpg';
import emeraldModelNecklaceImg from '../assets/images/emerald_model_necklace_pose_1796805427437.jpg';
import emeraldModelBanglesImg from '../assets/images/emerald_model_bangles_bracelet_pose_1796805427716.jpg';
import emeraldModelRingsImg from '../assets/images/emerald_model_cocktail_rings_pose_1796805427686.jpg';

interface SilverAndHorologySuiteProps {
  isAr: boolean;
  base24Gram: number;
  spotOunceUsd: number;
  activeFx: ActiveFxInfo;
  makingChargePercent: number;
  onLaunchSignageTheme: (theme: SignageThemeId) => void;
}

type SilverUnit = 'Gram' | 'Tola' | 'Ounce' | '100g Bar' | 'KG';
type WatchCategoryFilter = 'all' | 'horology' | 'joaillerie';
type VelvetCardFinish = 'maroon' | 'emerald' | 'espresso' | 'obsidian';

const SILVER_UNIT_MULTIPLIERS: Record<SilverUnit, { mult: number; short: string }> = {
  Gram: { mult: 1, short: '1g' },
  Tola: { mult: 11.6638038, short: '11.66g' },
  Ounce: { mult: 31.1034768, short: '1oz' },
  '100g Bar': { mult: 100, short: '100g' },
  KG: { mult: 1000, short: '1kg' },
};

const SILVER_TREND_POINTS = [29.42, 29.68, 29.55, 29.94, 30.18, 30.05, 30.48, 30.72, 30.61, 31.04];

interface LuxuryWatchItem {
  id: string;
  maison: 'Patek Philippe' | 'Audemars Piguet' | 'Rolex' | 'Tissot';
  category: 'horology' | 'joaillerie';
  editionEn: string;
  editionAr: string;
  modelEn: string;
  modelAr: string;
  specEn: string;
  specAr: string;
  usdRef: number;
  img: string;
}

const LUXURY_WATCHES: LuxuryWatchItem[] = [
  {
    id: 'patek-nautilus',
    maison: 'Patek Philippe',
    category: 'joaillerie',
    editionEn: 'HAUTE JOAILLERIE',
    editionAr: 'مجوهرات راقية',
    modelEn: 'Nautilus Joaillerie · 18K Rose Gold & Diamonds',
    modelAr: 'نوتيلوس جويلري · ذهب وردي ١٨ قيراط وألماس',
    specEn: '35.2mm Diamond-Set Bezel · Opaline Mother-of-Pearl',
    specAr: '٣٥.٢ مم إطار مرصع بالألماس · ميناء عرق اللؤلؤ',
    usdRef: 68500,
    img: luxuryWomensWatchImg,
  },
  {
    id: 'ap-royal-oak',
    maison: 'Audemars Piguet',
    category: 'horology',
    editionEn: 'SWISS CHRONOGRAPH',
    editionAr: 'كرونوغراف سويسري',
    modelEn: 'Royal Oak Chronograph · 18K Rose Gold & Steel',
    modelAr: 'رويال أوك كرونوغراف · ذهب وردي وفولاذ مصقول',
    specEn: '41mm Brushed Bezel · In-House Calibre 4401',
    specAr: '٤١ مم إطار مصقول · كاليبر ٤٤٠١ السويسري',
    usdRef: 54800,
    img: luxuryWatchDialImg,
  },
  {
    id: 'rolex-daydate',
    maison: 'Rolex',
    category: 'joaillerie',
    editionEn: 'LADIES EDITORIAL',
    editionAr: 'إصدار السيدات الفاخر',
    modelEn: 'Lady-Datejust 31 · 18K Gold & Diamond Bezel',
    modelAr: 'رولكس ليدي ديت جست ٣١ · ذهب ١٨ قيراط وألماس',
    specEn: '31mm Fluted & Pavé Diamond Bezel · Calibre 2236',
    specAr: '٣١ مم إطار مرصع بالألماس · كرونومتر سويسري معتمد',
    usdRef: 43200,
    img: emeraldModelRingsImg,
  },
  {
    id: 'tissot-couture',
    maison: 'Tissot',
    category: 'horology',
    editionEn: 'GALA EDITION',
    editionAr: 'إصدار السهرة',
    modelEn: 'PRX Powermatic 80 · 18K Gold & Gala Pairing',
    modelAr: 'تيسو باورماتيك ٨٠ وإصدار السهرة الذهبي',
    specEn: 'Swiss Automatic 80h Power Reserve · Anti-Reflective Crystal',
    specAr: 'أوتوماتيك سويسري احتياطي ٨٠ ساعة · كريستال مقاوم للخدش',
    usdRef: 2150,
    img: ladyEditorialVelvetGoldImg,
  },
];

const VELVET_CARD_FINISHES: Record<
  VelvetCardFinish,
  { labelEn: string; labelAr: string; bg: string; qrBg: string; swatch: string }
> = {
  maroon: {
    labelEn: 'Imperial Maroon',
    labelAr: 'العنابي الإمبراطوري',
    bg: 'bg-gradient-to-br from-[#2A050B] via-[#3A0810] to-[#120205]',
    qrBg: '2a050b',
    swatch: 'bg-[#4A0C16]',
  },
  emerald: {
    labelEn: 'Velvet Emerald',
    labelAr: 'الزمرد المخملي',
    bg: 'bg-gradient-to-br from-[#042920] via-[#06392C] to-[#031510]',
    qrBg: '042920',
    swatch: 'bg-[#074435]',
  },
  espresso: {
    labelEn: 'Dark Espresso',
    labelAr: 'الإسبريسو الداكن',
    bg: 'bg-gradient-to-br from-[#241612] via-[#170F0C] to-[#0C0807]',
    qrBg: '170f0c',
    swatch: 'bg-[#2E1C16]',
  },
  obsidian: {
    labelEn: 'Obsidian Noir',
    labelAr: 'الأوبسيديان الأسود',
    bg: 'bg-gradient-to-br from-[#141418] via-[#09090B] to-[#050507]',
    qrBg: '09090b',
    swatch: 'bg-[#1D1D22]',
  },
};

export function SilverAndHorologySuite({
  isAr,
  base24Gram,
  spotOunceUsd,
  activeFx,
  makingChargePercent,
  onLaunchSignageTheme,
}: SilverAndHorologySuiteProps) {
  const [silverUnit, setSilverUnit] = useState<SilverUnit>('Gram');
  const [watchFilter, setWatchFilter] = useState<WatchCategoryFilter>('all');
  const [selectedWatchId, setSelectedWatchId] = useState<string>(LUXURY_WATCHES[0].id);

  // 7D Visiting Card Studio controls (Velvet Maroon, Emerald, Espresso, Obsidian — Zero Blue)
  const [cardFinish, setCardFinish] = useState<VelvetCardFinish>('maroon');
  const [cardWatermark, setCardWatermark] = useState<'maroon-lady' | 'emerald-lady'>('maroon-lady');
  const [cardFace, setCardFace] = useState<'front' | 'back'>('front');

  // Silver live spot calculations derived cleanly from bullion spot
  const silverSpotOunceUsd = spotOunceUsd / 81.5;
  const silver999Gram = base24Gram / 81.5;
  const silver925Gram = silver999Gram * 0.925;
  const unitMeta = SILVER_UNIT_MULTIPLIERS[silverUnit];
  const mcFactor = 1 + (makingChargePercent || 2) / 100;

  const formatSilver = (gramRate: number) =>
    (gramRate * unitMeta.mult * mcFactor).toLocaleString('en-US', {
      minimumFractionDigits: Math.max(activeFx.decimals, 2),
      maximumFractionDigits: Math.max(activeFx.decimals, 3),
    });

  // Silver 24h SVG trend geometry
  const minPt = Math.min(...SILVER_TREND_POINTS);
  const maxPt = Math.max(...SILVER_TREND_POINTS);
  const rangePt = Math.max(maxPt - minPt, 0.1);
  const trendCoords = SILVER_TREND_POINTS.map((v, i) => {
    const x = (i / (SILVER_TREND_POINTS.length - 1)) * 280;
    const y = 64 - ((v - minPt) / rangePt) * 50;
    return { x, y };
  });
  const trendPath = trendCoords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const trendArea = `${trendPath} L 280 72 L 0 72 Z`;

  const filteredWatches =
    watchFilter === 'all'
      ? LUXURY_WATCHES
      : LUXURY_WATCHES.filter((w) => w.category === watchFilter);
  const activeWatch =
    filteredWatches.find((w) => w.id === selectedWatchId) || filteredWatches[0] || LUXURY_WATCHES[0];

  const activeFinish = VELVET_CARD_FINISHES[cardFinish];

  return (
    <section
      id="silver-horology-suite"
      className="saas-no-outlines relative z-10 w-full bg-gradient-to-b from-[#0A0808]/78 via-[#190509]/72 to-[#0A0808]/82 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 space-y-20">
        {/* =====================================================================
            PART 1: SILVER ATELIER & LIVE BULLION SUITE (FINE 999 & STERLING 925)
           ===================================================================== */}
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.28em] text-[#C8AD88] block">
                {isAr ? '٠٢ ب · أتيليه الفضة والسبائك الحية' : '02B · Fine Silver 999 & Sterling 925 Atelier'}
              </span>
              <h2 className="font-editorial-serif font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5F3EF] leading-[1.06] [text-wrap:balance]">
                {isAr ? (
                  <span className="font-amiri leading-snug">
                    سبائك <span className="text-[#E2E8F0]">الفضة ٩٩٩</span> والصياغة العمانية ٩٢٥.
                  </span>
                ) : (
                  <>
                    Fine Silver 999 &{' '}
                    <span className="italic font-normal text-[#DFC8A6]">
                      Sterling 925 Bullion.
                    </span>
                  </>
                )}
              </h2>
            </div>

            {/* Interactive Weight Unit Switcher for Silver */}
            <div className="flex flex-wrap items-center gap-1.5 surface-7d-well p-1.5 rounded-full">
              <Coins className="w-3.5 h-3.5 text-[#DFC8A6] mx-1.5 shrink-0" />
              {(Object.keys(SILVER_UNIT_MULTIPLIERS) as SilverUnit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setSilverUnit(u)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                    silverUnit === u ? 'pill-7d-recessed-active text-[#F5F3EF]' : 'pill-7d-extruded'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          {/* 12-Column Borderless 7D Silver Atelier Grid (Ladies Editorial Only, Zero Blue) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 7 Cols: Silver Atelier Photography + Ladies Editorial Jewelry Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <article className="sm:col-span-2 rounded-[28px] overflow-hidden surface-7d-espresso flex flex-col">
                <div className="relative h-[240px] sm:h-[290px] overflow-hidden bg-[#140D0B]">
                  <img
                    src={silverAtelierImg}
                    alt="Fine Silver 999 Bullion Bars and Sterling Silver 925 Omani Filigree Cuffs"
                    className="w-full h-full object-cover animate-luxury-zoom"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120205]/95 via-[#140D0B]/35 to-transparent flex flex-col justify-end p-6">
                    <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#DFC8A6]">
                      {isAr ? 'مجموعة الفضة الخالصة والإسترليني' : 'ASSAYED 999 BULLION & OMANI 925 FILIGREE'}
                    </span>
                    <h3 className="font-editorial-serif text-2xl sm:text-3xl font-semibold text-[#F5F3EF] mt-1">
                      {isAr ? (
                        <span className="font-amiri">عرض مباشر للسبائك والمجوهرات الفضية</span>
                      ) : (
                        'Dedicated Silver Showroom Signage'
                      )}
                    </h3>
                  </div>
                </div>
              </article>

              {/* Ladies Editorial Bangles & Bracelets Card */}
              <div className="rounded-[26px] overflow-hidden surface-7d-espresso relative min-h-[220px]">
                <img
                  src={emeraldModelBanglesImg}
                  alt="Editorial Lady wearing Carved 22K Gold Bangles and Diamond Bracelets"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120205]/95 via-[#140D0B]/35 to-transparent flex flex-col justify-end p-4">
                  <span className="text-[9.5px] font-mono uppercase tracking-[0.2em] text-[#DFC8A6]">
                    {isAr ? 'تشكيلة السيدات · أساور فاخرة' : 'LADIES EDITORIAL · BANGLES & CUFFS'}
                  </span>
                  <p className="font-editorial-serif text-lg font-semibold text-[#F5F3EF]">
                    {isAr ? 'أساور الذهب والفضة والألماس' : 'Sculpted Bangles & Diamond Cuffs'}
                  </p>
                </div>
              </div>

              {/* Ladies Editorial Cocktail Rings & Solitaires Card */}
              <div className="rounded-[26px] overflow-hidden surface-7d-espresso relative min-h-[220px]">
                <img
                  src={emeraldModelRingsImg}
                  alt="Editorial Lady wearing Diamond Cocktail Rings and Emerald Drops"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120205]/95 via-[#140D0B]/35 to-transparent flex flex-col justify-end p-4">
                  <span className="text-[9.5px] font-mono uppercase tracking-[0.2em] text-[#DFC8A6]">
                    {isAr ? 'تشكيلة السيدات · خواتم الألماس' : 'LADIES EDITORIAL · RINGS & SOLITAIRES'}
                  </span>
                  <p className="font-editorial-serif text-lg font-semibold text-[#F5F3EF]">
                    {isAr ? 'خواتم السوليتير والأقراط الملكية' : 'Cocktail Rings & Emerald Drops'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Live Fine Silver 999 & Sterling 925 Rate Cards + 24h Trend Chart */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {/* Fine Silver 999 Card */}
                <div className="rounded-[26px] p-6 surface-7d-espresso space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-[#C8AD88]">
                        {isAr ? 'فضة نقية · ٩٩٩.٠' : 'FINE SILVER · 999.0'}
                      </span>
                      <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                        {isAr ? 'الفضة الخالصة 999' : 'Pure Bullion Silver 999'}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full surface-7d-well text-[10px] font-mono font-bold text-[#E2E8F0]">
                      XAG 999
                    </span>
                  </div>

                  <div className="rounded-2xl p-4 surface-7d-well flex items-baseline justify-between gap-2 font-mono tabular-nums">
                    <span className="text-2xl sm:text-3xl font-black text-[#F5F3EF]">
                      {formatSilver(silver999Gram)}
                    </span>
                    <span className="text-xs font-bold text-[#C8AD88]">
                      {activeFx.currency} / {unitMeta.short}
                    </span>
                  </div>
                </div>

                {/* Sterling Silver 925 Card */}
                <div className="rounded-[26px] p-6 surface-7d-obsidian space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-[#B5A99E]">
                        {isAr ? 'فضة إسترليني · ٩٢٥' : 'STERLING SILVER · 925'}
                      </span>
                      <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                        {isAr ? 'فضة المجوهرات 925' : 'Omani Atelier Silver 925'}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full surface-7d-well text-[10px] font-mono font-bold text-[#DFC8A6]">
                      AG 925
                    </span>
                  </div>

                  <div className="rounded-2xl p-4 surface-7d-well flex items-baseline justify-between gap-2 font-mono tabular-nums">
                    <span className="text-2xl sm:text-3xl font-black text-[#DFC8A6]">
                      {formatSilver(silver925Gram)}
                    </span>
                    <span className="text-xs font-bold text-[#B5A99E]">
                      {activeFx.currency} / {unitMeta.short}
                    </span>
                  </div>
                </div>
              </div>

              {/* 24-Hour Silver (XAG) Trend Chart Card */}
              <div className="rounded-[26px] p-6 surface-7d-espresso space-y-3 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#DFC8A6]" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5F3EF]">
                      {isAr ? 'مؤشر الفضة ٢٤ ساعة (XAG/USD)' : '24h Silver Spot Trend (XAG/USD)'}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-xs font-bold text-emerald-300">
                    ${silverSpotOunceUsd.toFixed(2)} / oz
                  </span>
                </div>

                <div className="w-full pt-1">
                  <svg viewBox="0 0 280 74" className="w-full h-20 overflow-visible">
                    <defs>
                      <linearGradient id="silverTrendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#DFC8A6" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#140D0B" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={trendArea} fill="url(#silverTrendFill)" />
                    <path
                      d={trendPath}
                      fill="none"
                      stroke="#DFC8A6"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx={trendCoords[trendCoords.length - 1].x}
                      cy={trendCoords[trendCoords.length - 1].y}
                      r="4"
                      fill="#F5F3EF"
                    />
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchSignageTheme('velvet-burgundy')}
                  className="w-full py-3.5 px-5 rounded-full btn-champagne-bronze text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? 'تشغيل شاشة الذهب والفضة المباشرة'
                      : 'Launch Multi-Metal Live TV Board'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================================
            PART 2: HAUTE HORLOGERIE WATCHES & 7D VISITING CARD STUDIO
           ===================================================================== */}
        <div className="space-y-10 pt-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.28em] text-[#C8AD88] block">
                {isAr
                  ? '٠٢ ج · الساعات السويسرية الفاخرة وبطاقات الأعمال 7D'
                  : '02C · Haute Horlogerie Watches & 7D Visiting Card Studio'}
              </span>
              <h2 className="font-editorial-serif font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5F3EF] leading-[1.06] [text-wrap:balance]">
                {isAr ? (
                  <span className="font-amiri leading-snug">
                    الساعات السويسرية الفاخرة <span className="bronze-metallic-text">والبطاقة الملكية 7D.</span>
                  </span>
                ) : (
                  <>
                    Swiss Timepieces &{' '}
                    <span className="italic font-normal text-[#DFC8A6]">
                      Haute Horlogerie.
                    </span>
                  </>
                )}
              </h2>
            </div>

            {/* Horology Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5 surface-7d-well p-1.5 rounded-full">
              <Watch className="w-3.5 h-3.5 text-[#C8AD88] mx-1.5 shrink-0" />
              {[
                { id: 'all', en: 'All Maisons', ar: 'الكل' },
                { id: 'joaillerie', en: 'Diamond Dress', ar: 'ساعات الألماس' },
                { id: 'horology', en: 'Chronographs', ar: 'كرونوغراف' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setWatchFilter(tab.id as WatchCategoryFilter);
                    const nextList =
                      tab.id === 'all'
                        ? LUXURY_WATCHES
                        : LUXURY_WATCHES.filter((w) => w.category === tab.id);
                    if (nextList[0]) setSelectedWatchId(nextList[0].id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    watchFilter === tab.id ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                  }`}
                >
                  {isAr ? tab.ar : tab.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT 7 COLS: Luxury Watches Interactive Showcase (Patek, AP, Rolex, Tissot) */}
            <div className="lg:col-span-7 rounded-[28px] p-6 sm:p-7 surface-7d-espresso flex flex-col justify-between gap-5">
              {/* Iconic Swiss Brand Selector Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {filteredWatches.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setSelectedWatchId(w.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-editorial-serif font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                        activeWatch.id === w.id ? 'pill-7d-recessed-active text-[#F5E29C]' : 'pill-7d-extruded'
                      }`}
                    >
                      {w.maison}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8AD88]">
                  {isAr ? activeWatch.editionAr : activeWatch.editionEn}
                </span>
              </div>

              {/* Active Timepiece High-Resolution Stage */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#120205] shadow-[0_22px_48px_rgba(0,0,0,0.82)]">
                <img
                  key={activeWatch.img}
                  src={activeWatch.img}
                  alt={`${activeWatch.maison} ${activeWatch.modelEn}`}
                  className="w-full h-full object-cover object-top sm:object-center animate-luxury-zoom"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120205]/95 via-[#140D0B]/25 to-transparent flex flex-col justify-end p-5 sm:p-6">
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.26em] text-[#DFC8A6]">
                    {activeWatch.maison}
                  </span>
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-semibold text-[#F5F3EF] mt-0.5">
                    {isAr ? activeWatch.modelAr : activeWatch.modelEn}
                  </h3>
                  <p className="text-xs text-[#C8B9A6] mt-1">
                    {isAr ? activeWatch.specAr : activeWatch.specEn}
                  </p>
                </div>
              </div>

              {/* Valuation + Showroom Horology Signage Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="rounded-2xl px-4 py-3 surface-7d-well font-mono tabular-nums">
                  <span className="block text-[9.5px] uppercase tracking-wider text-[#B5A99E]">
                    {isAr ? 'القيمة التقديرية للمعرض' : 'Showroom Boutique Valuation'}
                  </span>
                  <span className="text-lg sm:text-xl font-black text-[#DFC8A6]">
                    {(activeWatch.usdRef * activeFx.factorToUsd).toLocaleString('en-US', {
                      maximumFractionDigits: 0,
                    })}{' '}
                    {activeFx.currency}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchSignageTheme('royal-emerald')}
                  className="pill-7d-extruded px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#DFC8A6] hover:text-[#F5F3EF] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C8AD88]" />
                  <span>
                    {isAr ? 'عرض الساعات على شاشة المعرض' : 'Launch Horology TV Display'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* RIGHT 5 COLS: 7D Luxury Business Visiting Card Studio (Velvet Maroon/Emerald/Espresso/Obsidian + Ladies Watermarks + Pure Sticker Logo) */}
            <div className="lg:col-span-5 rounded-[28px] p-6 sm:p-7 surface-7d-obsidian flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#C8AD88]">
                    {isAr ? 'استوديو بطاقات الأعمال 7D' : '7D Luxury Visiting Card Studio'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCardFace((f) => (f === 'front' ? 'back' : 'front'))}
                    className="px-3 py-1 rounded-full pill-7d-extruded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCw className="w-3 h-3 text-[#C8AD88]" />
                    <span>{cardFace === 'front' ? (isAr ? 'الوجه الخلفي' : 'Flip QR') : isAr ? 'الواجهة' : 'Front'}</span>
                  </button>
                </div>

                <h3 className="font-editorial-serif text-2xl sm:text-3xl font-semibold text-[#F5F3EF]">
                  {isAr ? (
                    <span className="font-amiri">بطاقة VIP وملف الأعمال الفاخر</span>
                  ) : (
                    'Bespoke VIP & Executive Cards'
                  )}
                </h3>

                {/* 4 Velvet Finish Swatches (Zero Blue) */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(Object.keys(VELVET_CARD_FINISHES) as VelvetCardFinish[]).map((key) => {
                    const finish = VELVET_CARD_FINISHES[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCardFinish(key)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                          cardFinish === key ? 'pill-7d-recessed-active text-[#F5E29C]' : 'pill-7d-extruded'
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${finish.swatch}`} />
                        <span>{isAr ? finish.labelAr : finish.labelEn}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Ladies Editorial Watermark Style Toggle */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCardWatermark('maroon-lady')}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                      cardWatermark === 'maroon-lady' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                    }`}
                  >
                    {isAr ? 'خلفية المخمل العنابي' : 'Velvet Maroon Editorial'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardWatermark('emerald-lady')}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                      cardWatermark === 'emerald-lady' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                    }`}
                  >
                    {isAr ? 'خلفية الزمرد الملكي' : 'Royal Emerald Editorial'}
                  </button>
                </div>
              </div>

              {/* 7D Sculpted Luxury Visiting Card (Pure Borderless Die-Cut ADNEX Sticker + Ladies Model Watermark) */}
              <div
                className={`relative rounded-[24px] p-6 overflow-hidden aspect-[16/10] flex flex-col justify-between shadow-[0_26px_54px_rgba(0,0,0,0.88),inset_0_1px_1px_rgba(255,240,196,0.18)] text-[#F5F3EF] transition-all duration-500 ${activeFinish.bg}`}
              >
                <img
                  src={cardWatermark === 'maroon-lady' ? ladyEditorialVelvetGoldImg : emeraldModelNecklaceImg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top opacity-[0.18] mix-blend-luminosity"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/78 via-black/45 to-black/25"
                />

                {cardFace === 'front' ? (
                  <>
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <AdnexGoldEmblem className="w-10 h-13 shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)]" />
                        <div>
                          <span className="block font-editorial-serif text-sm sm:text-base font-bold tracking-[0.2em] text-[#F5E29C]">
                            ADNEX JEWELLERY
                          </span>
                          <span className="block text-[9.5px] font-mono text-[#C8AD88]">
                            GOLD • SILVER 999 • HOROLOGY
                          </span>
                        </div>
                      </div>
                      <span className="font-amiri text-base text-[#DFC8A6]" dir="rtl">
                        أدنيكس للمجوهرات
                      </span>
                    </div>

                    <div className="relative z-10 flex items-end justify-between gap-3">
                      <div>
                        <span className="block font-editorial-serif text-xl font-semibold text-[#F5F3EF]">
                          Adnan Thottathil
                        </span>
                        <span className="block text-[10.5px] text-[#DFC8A6]">
                          ADNEX Solution · Muscat, Sultanate of Oman
                        </span>
                      </div>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#C8AD88]">
                        VIP SUITE
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative z-10 flex items-center justify-between gap-4 my-auto">
                    <div className="space-y-2 flex-1 min-w-0 text-xs">
                      <div className="flex items-center gap-2">
                        <AdnexGoldEmblem className="w-6 h-8 shrink-0" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5E29C]">
                          Direct Concierge
                        </span>
                      </div>
                      <a
                        href="https://wa.me/96898675132"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-[#F5F3EF] hover:text-[#F5E29C] truncate"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#C8AD88] shrink-0" />
                        <span>+968 9867 5132</span>
                      </a>
                      <a
                        href="mailto:contactadnex@gmail.com"
                        className="flex items-center gap-1.5 text-[#C8B9A6] hover:text-[#F5E29C] truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#C8AD88] shrink-0" />
                        <span>contactadnex@gmail.com</span>
                      </a>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#DFC8A6]">
                        <Check className="w-3 h-3" />
                        <span>adnexsolution.com · GCC Verified</span>
                      </span>
                    </div>
                    <div className="p-2 surface-7d-well rounded-xl shrink-0 text-center">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=d4af37&bgcolor=${activeFinish.qrBg}&data=https%3A%2F%2Fadnexsolution.online`}
                        alt="ADNEX Digital Business Profile QR"
                        className="w-16 h-16 object-contain"
                        referrerPolicy="no-referrer"
                      />
                      <span className="block text-[7.5px] font-mono text-[#F5E29C] mt-1">SCAN VIP</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs text-[#B5A99E] leading-relaxed">
                {isAr
                  ? 'بطاقات أعمال رقمية ومطبوعة بتقنية 7D بألوان العنابي الملكي والزمرد والإسبريسو مع شعار قص ليزري نظيف.'
                  : 'Delivered in Imperial Maroon, Velvet Emerald, Dark Espresso, and Obsidian Noir with pure borderless 3D gold sticker embossing and instant NFC/QR vCards.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
