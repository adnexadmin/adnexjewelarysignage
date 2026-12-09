import React, { useState, useEffect, useRef } from 'react';
import {
  Tv,
  Calculator,
  Sparkles,
  Megaphone,
  Award,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Wifi,
  WifiOff,
  RotateCw,
  MessageSquare,
  Mail,
  Check,
  Radio,
  BookOpen,
  ArrowUpRight,
} from 'lucide-react';
import { Slide } from '../types';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';
import ladyEditorialVelvetGoldImg from '../assets/images/lady_editorial_velvet_gold_1796809778892.jpg';
import heroGlamorousGoldModelImg from '../assets/images/hero_glamorous_gold_diamond_model_1796805425405.jpg';
import heroDiamondBanglesMaroonImg from '../assets/images/hero_model_diamond_bangles_maroon_1796804431435.jpg';
import emeraldModelNecklaceImg from '../assets/images/emerald_model_necklace_pose_1796805427437.jpg';
import emeraldModelBanglesImg from '../assets/images/emerald_model_bangles_bracelet_pose_1796805427716.jpg';
import emeraldModelRingsImg from '../assets/images/emerald_model_cocktail_rings_pose_1796805427686.jpg';
import bentoEcommerceAtelierImg from '../assets/images/bento_ecommerce_atelier_1796802420157.jpg';
import bentoBrandStationeryImg from '../assets/images/bento_brand_stationery_gold_1796802420484.jpg';
import diamondSolitaireImg from '../assets/images/diamond_solitaire_rings_1796800692832.jpg';
import velvetMaroonJewelryImg from '../assets/images/hero_velvet_maroon_jewelry_1796799007612.jpg';
import promo1Img from '../assets/images/luxury_jewellery_promo_1783718847781.jpg';

export interface ActiveFxInfo {
  code: string;
  flag: string;
  name: string;
  currency: string;
  symbol: string;
  symbolAr: string;
  factorToUsd: number;
  decimals: number;
}

interface AgencyDigitalSuiteProps {
  isAr: boolean;
  slides: Slide[];
  base24Gram: number;
  activeFx: ActiveFxInfo;
  makingChargePercent: number;
  onJumpToTvShowcase: () => void;
}

const PILLAR_1_MODEL_LOOKS = [
  {
    id: 'lady-look-1',
    img: ladyEditorialVelvetGoldImg,
    labelEn: 'Velvet Maroon Couture · 22K Gold & Diamond Collar Suite',
    labelAr: 'كوتور المخمل العنابي · عقد الذهب والألماس عيار ٢٢',
  },
  {
    id: 'lady-look-2',
    img: emeraldModelNecklaceImg,
    labelEn: 'Royal Emerald Edit · Tiered 22K Gold & Emerald Necklace',
    labelAr: 'إصدار الزمرد الملكي · عقد الذهب والزمرد المتدرج',
  },
  {
    id: 'lady-look-3',
    img: emeraldModelBanglesImg,
    labelEn: 'Haute Joaillerie · Stacked 22K Carved Gold Bangles & Bracelets',
    labelAr: 'مجوهرات راقية · أساور الذهب المنقوشة عيار ٢٢ قيراط',
  },
  {
    id: 'lady-look-4',
    img: emeraldModelRingsImg,
    labelEn: 'Bridal Solitaire Edit · 18K Diamond Cocktail Rings & Drops',
    labelAr: 'تشكيلة السوليتير · خواتم الألماس وأقراط الزمرد الفاخرة',
  },
];

const ECOM_CATALOG = [
  {
    id: 'bridal-emerald',
    titleEn: 'Bridal Heritage Suite 22K',
    titleAr: 'طقم الزفاف التراثي عيار ٢٢',
    karat: '22K' as const,
    defaultGrams: 48.5,
    img: bentoEcommerceAtelierImg,
  },
  {
    id: 'omani-collar',
    titleEn: 'Royal Omani Filigree 24K',
    titleAr: 'القلادة العمانية الملكية ٢٤',
    karat: '24K' as const,
    defaultGrams: 32.0,
    img: velvetMaroonJewelryImg,
  },
  {
    id: 'solitaire-ring',
    titleEn: 'GIA Diamond Solitaire 18K',
    titleAr: 'خاتم سوليتير ألماس ١٨',
    karat: '18K' as const,
    defaultGrams: 8.4,
    img: diamondSolitaireImg,
  },
];

const STUDIO_LIGHTING_PRESETS = [
  {
    id: 'maroon',
    labelEn: 'Velvet Maroon',
    labelAr: 'مخمل عنابي',
    frameBg: 'bg-gradient-to-br from-[#26050B] via-[#1B0307] to-[#120205]',
  },
  {
    id: 'espresso',
    labelEn: 'Dark Espresso',
    labelAr: 'إسبريسو داكن',
    frameBg: 'bg-gradient-to-br from-[#140D0B] via-[#1D1310] to-[#0A0808]',
  },
  {
    id: 'bronze',
    labelEn: 'Warm Bronze',
    labelAr: 'برونز دافئ',
    frameBg: 'bg-gradient-to-br from-[#2C2118] via-[#1E150F] to-[#120D09]',
  },
];

const CAMPAIGN_TEMPLATES = [
  {
    id: 'instagram',
    formatEn: 'Instagram Poster',
    formatAr: 'بوستر إنستغرام',
    headlineEn: 'Velvet Maroon 22K Diamond Edit',
    headlineAr: 'تشكيلة المخمل العنابي للذهب والألماس',
    offerEn: 'Zero-Spread Live Gold & Silver Rate',
    offerAr: 'أسعار الذهب والفضة الحية بدون هامش إضافي',
    img: heroGlamorousGoldModelImg,
  },
  {
    id: 'eid-wedding',
    formatEn: 'Gala & Bridal',
    formatAr: 'كتالوج الأعراس والسهرات',
    headlineEn: 'Royal Emerald & 22K Gold Couture',
    headlineAr: 'إصدار الزمرد الملكي والذهب الفاخر',
    offerEn: 'Complimentary Atelier Engraving',
    offerAr: 'نقش فاخر مجاني للأطقم والساعات الملكية',
    img: emeraldModelNecklaceImg,
  },
  {
    id: 'flyer',
    formatEn: 'Digital Flyer',
    formatAr: 'منشور رقمي',
    headlineEn: 'Omani 22K Bangles & Bridal Heritage',
    headlineAr: 'أساور عمانية ٢٢ قيراط وصياغة ملكية',
    offerEn: 'Instant Buyback Guarantee',
    offerAr: 'ضمان إعادة الشراء الفوري',
    img: heroDiamondBanglesMaroonImg,
  },
];

export function AgencyDigitalSuite({
  isAr,
  slides,
  base24Gram,
  activeFx,
  makingChargePercent,
  onJumpToTvShowcase,
}: AgencyDigitalSuiteProps) {
  // Pillar 1: Smart TV Live Gold Signage state + Auto-Cycling Model Looks
  const [simMakingPct, setSimMakingPct] = useState<number>(makingChargePercent || 2);
  const [simOfflineMode, setSimOfflineMode] = useState(false);
  const [simAudioTrack, setSimAudioTrack] = useState<'quran' | 'radio'>('quran');
  const [pillarModelIdx, setPillarModelIdx] = useState(0);

  useEffect(() => {
    const modelTimer = setInterval(() => {
      setPillarModelIdx((prev) => (prev + 1) % PILLAR_1_MODEL_LOOKS.length);
    }, 3500);
    return () => clearInterval(modelTimer);
  }, []);

  // Pillar 2: Luxury Jewellery E-Commerce Calculator state
  const [selectedPieceIdx, setSelectedPieceIdx] = useState(0);
  const [calcKarat, setCalcKarat] = useState<'24K' | '22K' | '21K' | '18K'>('22K');
  const [calcGrams, setCalcGrams] = useState<number>(48.5);

  // Pillar 3: AI 3D Jewelry Renders & Studio Shoots (10-photo horizontal swiping studio)
  const [studioIdx, setStudioIdx] = useState(0);
  const [studioLighting, setStudioLighting] = useState<'maroon' | 'espresso' | 'bronze'>('maroon');
  const [isStudioAutoPaused, setIsStudioAutoPaused] = useState(false);
  const studioDragStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isStudioAutoPaused || slides.length === 0) return;
    const timer = setInterval(() => {
      setStudioIdx((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isStudioAutoPaused, slides.length]);

  // Pillar 4: Social Media & Eid/Bridal Campaigns template switcher
  const [campaignIdx, setCampaignIdx] = useState(0);

  // Pillar 5: Corporate Brand Identity & VIP Digital Profiles
  const [brandCardMode, setBrandCardMode] = useState<'packaging' | 'vip-front' | 'vip-back'>('packaging');

  const karatRatioMap = {
    '24K': 1,
    '22K': 22 / 24,
    '21K': 21 / 24,
    '18K': 18 / 24,
  };

  const activeEcomPiece = ECOM_CATALOG[selectedPieceIdx] || ECOM_CATALOG[0];
  const gramRateForKarat = base24Gram * karatRatioMap[calcKarat];
  const rawGoldTotal = gramRateForKarat * calcGrams;
  const makingTotal = rawGoldTotal * ((makingChargePercent || 2) / 100);
  const finalEcomTotal = rawGoldTotal + makingTotal;

  const activeStudioPreset =
    STUDIO_LIGHTING_PRESETS.find((p) => p.id === studioLighting) || STUDIO_LIGHTING_PRESETS[0];
  const activeStudioSlide = slides[studioIdx] || slides[0];
  const activeCampaign = CAMPAIGN_TEMPLATES[campaignIdx] || CAMPAIGN_TEMPLATES[0];
  const activePillarModel = PILLAR_1_MODEL_LOOKS[pillarModelIdx] || PILLAR_1_MODEL_LOOKS[0];

  const stepStudio = (delta: number) => {
    if (slides.length === 0) return;
    setStudioIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <section
      id="adnex-digital-suite"
      className="saas-no-outlines relative z-10 w-full bg-gradient-to-b from-[#0A0808]/76 via-[#140D0B]/70 to-[#0A0808]/78 py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 space-y-12">
        {/* Editorial Numbered Portfolio Header (02 · 360° Digital Ecosystem) — Zero 1px borders */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.28em] text-[#C8AD88] block">
              {isAr ? '٠٢ · المنظومة الرقمية المتكاملة' : '02 · 360° Digital Ecosystem for Jewellers'}
            </span>
            <h2 className="font-editorial-serif font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5F3EF] [text-wrap:balance] leading-[1.06]">
              {isAr ? (
                <span className="font-amiri leading-snug">
                  منظومة <span className="bronze-metallic-text">أدنكس الرقمية</span> لدور المجوهرات
                </span>
              ) : (
                <>
                  Built for{' '}
                  <span className="italic font-normal text-[#C8AD88]">
                    High-Jewellery Maisons.
                  </span>
                </>
              )}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#B5A99E] max-w-md leading-relaxed">
            {isAr
              ? 'خمس قدرات متكاملة في لوحة واحدة: شاشات الأسعار الحية، المتاجر الذكية، تصوير ٣D، الحملات الإعلانية، والهوية التنفيذية.'
              : 'Five interactive pillars engineered for gold & diamond ateliers—live Smart TV signage, weight-synced e-commerce, 3D macro studios, bridal campaigns, and executive VIP identity.'}
          </p>
        </div>

        {/* BORDERLESS 7D BENTO ECOSYSTEM GRID (True 7D Tactile Neumorphism, Zero frame lines) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* PILLAR 1 (TALL LEFT): Smart TV Live Gold Signage + Auto-Cycling Model Looks */}
          <article className="lg:col-span-5 surface-7d-espresso rounded-[28px] overflow-hidden flex flex-col justify-between">
            <div className="relative h-[340px] sm:h-[400px] lg:flex-1 lg:min-h-[380px] overflow-hidden bg-[#140D0B]">
              {PILLAR_1_MODEL_LOOKS.map((look, idx) => (
                <img
                  key={look.id}
                  src={look.img}
                  alt={look.labelEn}
                  className={`absolute inset-0 w-full h-full object-cover object-top animate-luxury-zoom transition-opacity duration-[1500ms] ease-in-out ${
                    idx === pillarModelIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = promo1Img;
                  }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#140D0B] via-[#140D0B]/30 to-transparent pointer-events-none" />

              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-10">
                <span className="text-[11px] font-mono font-semibold text-[#C8AD88] surface-7d-maroon-glass px-3.5 py-1.5 rounded-full">
                  01 · {isAr ? 'شاشات الذهب' : 'Smart TV Signage'}
                </span>
                <button
                  type="button"
                  onClick={() => setSimOfflineMode((v) => !v)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    simOfflineMode ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                  }`}
                >
                  {simOfflineMode ? <WifiOff className="w-3 h-3" /> : <Wifi className="w-3 h-3" />}
                  <span>
                    {simOfflineMode
                      ? isAr ? 'تخزين محلي' : 'Offline Cache'
                      : isAr ? 'مزامنة ١٥ث' : '15s Live Sync'}
                  </span>
                </button>
              </div>

              <div className="absolute bottom-4 inset-x-6 text-[#F5F3EF] space-y-2 z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#DFC8A6] truncate">
                    {isAr ? activePillarModel.labelAr : activePillarModel.labelEn}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {PILLAR_1_MODEL_LOOKS.map((look, idx) => (
                      <button
                        key={look.id}
                        type="button"
                        aria-label={`Select model look ${idx + 1}`}
                        onClick={() => setPillarModelIdx(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === pillarModelIdx ? 'w-5 bg-[#C8AD88]' : 'w-1.5 bg-[#F5F3EF]/35'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="font-editorial-serif text-2xl sm:text-3xl font-semibold leading-tight">
                  {isAr ? (
                    <span className="font-amiri">شاشات العرض الحية للذهب</span>
                  ) : (
                    'Smart TV Live Gold Signage'
                  )}
                </h3>
                <p className="text-xs text-[#B5A99E]">
                  {isAr
                    ? 'مزامنة ١٥ ثانية مع المصنعية وتلاوة القرآن الكريم والإذاعة'
                    : 'Automated 24K–18K bullion boards with audio ambience and 24/7 offline resilience.'}
                </p>
              </div>
            </div>

            {/* Borderless 7D Tactile Interactive Mini-Controls */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
                <div className="rounded-2xl p-3.5 surface-7d-well">
                  <span className="block text-[10px] uppercase tracking-wider text-[#B5A99E]">
                    24K + {simMakingPct}%
                  </span>
                  <span className="text-lg font-extrabold text-[#DFC8A6]">
                    {(base24Gram * (1 + simMakingPct / 100)).toFixed(activeFx.decimals)} {activeFx.currency}
                  </span>
                </div>
                <div className="rounded-2xl p-3.5 surface-7d-well">
                  <span className="block text-[10px] uppercase tracking-wider text-[#B5A99E]">
                    22K + {simMakingPct}%
                  </span>
                  <span className="text-lg font-extrabold text-[#DFC8A6]">
                    {(base24Gram * (22 / 24) * (1 + simMakingPct / 100)).toFixed(activeFx.decimals)} {activeFx.currency}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {[0, 2, 5].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setSimMakingPct(pct)}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer ${
                        simMakingPct === pct ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSimAudioTrack('quran')}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                      simAudioTrack === 'quran' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                    }`}
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>{isAr ? 'القرآن' : 'Quran'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimAudioTrack('radio')}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                      simAudioTrack === 'radio' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                    }`}
                  >
                    <Radio className="w-3 h-3" />
                    <span>FM</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={onJumpToTvShowcase}
                className="w-full py-3 px-4 rounded-full pill-7d-extruded text-[#DFC8A6] hover:text-[#F5F3EF] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Tv className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعراض شاشة التلفزيون الحية' : 'Preview Live TV Engine'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* RIGHT 7 COLUMNS: 4 Interactive Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* PILLAR 2: Luxury Jewellery E-Commerce Websites */}
            <article className="surface-7d-espresso rounded-[28px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#C8AD88]">
                    02 · {isAr ? 'متاجر المجوهرات' : 'Luxury E-Commerce'}
                  </span>
                  <Calculator className="w-4 h-4 text-[#C8AD88]" />
                </div>

                <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                  {isAr ? <span className="font-amiri">متاجر المجوهرات الفاخرة</span> : 'Luxury Jewellery E-Commerce'}
                </h3>

                <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#0A0808] shadow-[0_14px_32px_rgba(0,0,0,0.75)]">
                  <img
                    src={activeEcomPiece.img}
                    alt={activeEcomPiece.titleEn}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = promo1Img;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3.5">
                    <span className="text-xs font-semibold text-[#F5F3EF] truncate">
                      {isAr ? activeEcomPiece.titleAr : activeEcomPiece.titleEn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Borderless Interactive Gold-Weight Calculator */}
              <div className="rounded-2xl p-4 surface-7d-well space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {ECOM_CATALOG.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedPieceIdx(idx);
                        setCalcKarat(item.karat);
                        setCalcGrams(item.defaultGrams);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold cursor-pointer transition-all ${
                        selectedPieceIdx === idx ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {item.karat} · {item.defaultGrams}g
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {(['24K', '22K', '21K', '18K'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setCalcKarat(k)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold cursor-pointer ${
                        calcKarat === k ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                  <input
                    type="range"
                    min={2}
                    max={120}
                    step={0.5}
                    value={calcGrams}
                    aria-label="Weight in grams"
                    onChange={(e) => setCalcGrams(parseFloat(e.target.value))}
                    className="flex-1 accent-[#C8AD88] cursor-pointer min-w-[65px]"
                  />
                  <span className="font-mono tabular-nums text-[11px] font-bold text-[#DFC8A6]">
                    {calcGrams.toFixed(1)}g
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 font-mono tabular-nums">
                  <span className="text-[10px] text-[#B5A99E]">
                    +{makingChargePercent}% Making
                  </span>
                  <span className="text-base font-extrabold text-[#DFC8A6]">
                    {finalEcomTotal.toLocaleString('en-US', {
                      minimumFractionDigits: activeFx.decimals,
                      maximumFractionDigits: activeFx.decimals,
                    })}{' '}
                    {activeFx.currency}
                  </span>
                </div>
              </div>
            </article>

            {/* PILLAR 3: AI 3D Jewelry Renders & Studio Shoots (10-Photo Swiping Studio) */}
            <article className="surface-7d-espresso rounded-[28px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#C8AD88]">
                    03 · {isAr ? 'استوديو ٣D' : '10-Photo Studio'}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#C8AD88]" />
                </div>

                <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                  {isAr ? <span className="font-amiri">رندرة ٣D وتصوير الماكرو</span> : 'AI 3D Renders & Studio Shoots'}
                </h3>

                {/* Swiping 10-Photo Borderless Stage */}
                <div
                  className={`relative rounded-2xl overflow-hidden aspect-[16/9] shadow-[0_14px_32px_rgba(0,0,0,0.75)] ${activeStudioPreset.frameBg} select-none touch-pan-y cursor-grab active:cursor-grabbing`}
                  onPointerDown={(e) => {
                    studioDragStartX.current = e.clientX;
                  }}
                  onPointerUp={(e) => {
                    if (studioDragStartX.current === null) return;
                    const dx = e.clientX - studioDragStartX.current;
                    studioDragStartX.current = null;
                    if (Math.abs(dx) < 35) return;
                    const next = isAr ? dx > 0 : dx < 0;
                    stepStudio(next ? 1 : -1);
                  }}
                >
                  <div
                    className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: `translateX(${isAr ? studioIdx * 100 : -studioIdx * 100}%)`,
                    }}
                  >
                    {slides.map((slide, idx) => (
                      <div key={slide.code || idx} className="w-full h-full shrink-0 relative overflow-hidden">
                        <img
                          src={slide.img || promo1Img}
                          alt={slide.titleEn}
                          draggable={false}
                          className="w-full h-full object-cover animate-luxury-zoom pointer-events-none"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = promo1Img;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end justify-between p-3.5">
                          <span className="font-editorial-serif italic text-sm text-[#F5F3EF] truncate">
                            {isAr ? slide.titleAr : slide.titleEn}
                          </span>
                          <span className="text-[9.5px] font-mono text-[#DFC8A6] shrink-0">
                            {idx + 1}/{slides.length}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Studio Lighting & Reel Controls */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {STUDIO_LIGHTING_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setStudioLighting(preset.id as 'maroon' | 'espresso' | 'bronze')}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold cursor-pointer transition-all ${
                          studioLighting === preset.id ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                        }`}
                      >
                        {isAr ? preset.labelAr : preset.labelEn}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => stepStudio(-1)}
                      aria-label="Previous studio photo"
                      className="w-7 h-7 rounded-full pill-7d-extruded flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepStudio(1)}
                      aria-label="Next studio photo"
                      className="w-7 h-7 rounded-full pill-7d-extruded flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsStudioAutoPaused((p) => !p)}
                      aria-label={isStudioAutoPaused ? 'Play studio reel' : 'Pause studio reel'}
                      className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer ${
                        isStudioAutoPaused ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {isStudioAutoPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                {/* Borderless 5×2 Filmstrip */}
                <div className="grid grid-cols-5 gap-1.5">
                  {slides.slice(0, 10).map((slide, idx) => (
                    <button
                      key={slide.code || idx}
                      type="button"
                      onClick={() => setStudioIdx(idx)}
                      className={`rounded-lg overflow-hidden aspect-[16/10] transition-all cursor-pointer ${
                        idx === studioIdx
                          ? 'scale-105 shadow-[0_8px_18px_rgba(0,0,0,0.85)] opacity-100'
                          : 'opacity-45 hover:opacity-85'
                      }`}
                    >
                      <img
                        src={slide.img || promo1Img}
                        alt={slide.titleEn}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
                <p className="text-[10px] font-mono text-[#B5A99E] truncate">
                  {activeStudioSlide?.code || `#${studioIdx + 1}`} · {isAr ? activeStudioSlide?.titleAr : activeStudioSlide?.titleEn}
                </p>
              </div>
            </article>

            {/* PILLAR 4: Social Media & Eid/Bridal Marketing Campaigns */}
            <article className="surface-7d-espresso rounded-[28px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#C8AD88]">
                    04 · {isAr ? 'حملات العيد والأعراس' : 'Bridal & Eid Marketing'}
                  </span>
                  <Megaphone className="w-4 h-4 text-[#C8AD88]" />
                </div>

                <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                  {isAr ? <span className="font-amiri">الحملات الإعلانية والتسويق</span> : 'Social Media & Bridal Campaigns'}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {CAMPAIGN_TEMPLATES.map((tpl, idx) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setCampaignIdx(idx)}
                      className={`px-3 py-1 rounded-full text-[10.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        campaignIdx === idx ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {isAr ? tpl.formatAr : tpl.formatEn}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#120205] shadow-[0_14px_32px_rgba(0,0,0,0.75)]">
                <img
                  src={activeCampaign.img}
                  alt={activeCampaign.headlineEn}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = promo1Img;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#120205]/92 via-[#26050B]/55 to-transparent p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[9.5px] font-mono text-[#DFC8A6]">
                    <span>{isAr ? activeCampaign.formatAr : activeCampaign.formatEn}</span>
                    <span>
                      22K: {(base24Gram * (22 / 24)).toFixed(activeFx.decimals)} {activeFx.currency}/g
                    </span>
                  </div>
                  <div className="space-y-0.5 max-w-[240px]">
                    <h4 className="font-editorial-serif text-xl font-semibold text-[#F5F3EF] leading-tight">
                      {isAr ? activeCampaign.headlineAr : activeCampaign.headlineEn}
                    </h4>
                    <p className="text-[11px] text-[#C8AD88]">
                      {isAr ? activeCampaign.offerAr : activeCampaign.offerEn}
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* PILLAR 5: Corporate Brand Identity & VIP Digital Profiles */}
            <article className="surface-7d-espresso rounded-[28px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#C8AD88]">
                    05 · {isAr ? 'الهوية التنفيذية' : 'Maison Identity'}
                  </span>
                  <Award className="w-4 h-4 text-[#C8AD88]" />
                </div>

                <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                  {isAr ? <span className="font-amiri">الهوية والبطاقات الرقمية VIP</span> : 'Brand Identity & VIP Profiles'}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'packaging', en: 'Atelier Suite', ar: 'التغليف الملكي' },
                    { id: 'vip-front', en: 'VIP Card', ar: 'بطاقة VIP' },
                    { id: 'vip-back', en: 'Scan QR', ar: 'رمز QR' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setBrandCardMode(tab.id as 'packaging' | 'vip-front' | 'vip-back')}
                      className={`px-3 py-1 rounded-full text-[10.5px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        brandCardMode === tab.id ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {isAr ? tab.ar : tab.en}
                    </button>
                  ))}
                </div>
              </div>

              {brandCardMode === 'packaging' ? (
                <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#140D0B] shadow-[0_14px_32px_rgba(0,0,0,0.75)]">
                  <img
                    src={bentoBrandStationeryImg}
                    alt="Luxury Velvet Jewellery Packaging & Brass Crest"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120205]/90 via-transparent to-transparent p-3.5 flex items-end justify-between gap-2">
                    <span className="text-xs font-medium text-[#F5F3EF]">
                      {isAr ? 'شعارات وأختام وبطاقات ملكية' : 'Monogram Crests, Velvet Boxes & VIP Profiles'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBrandCardMode('vip-front')}
                      className="px-3 py-1 rounded-full text-[10px] font-bold btn-champagne-bronze inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>{isAr ? 'VIP' : 'Preview Card'}</span>
                    </button>
                  </div>
                </div>
              ) : brandCardMode === 'vip-front' ? (
                <div className="relative rounded-2xl p-5 overflow-hidden bg-gradient-to-br from-[#2A050B] via-[#1C0408] to-[#0E0707] shadow-[0_22px_46px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(255,235,205,0.18)] text-[#F5F3EF] aspect-[16/9] flex flex-col justify-between">
                  {/* Subtle Low-Opacity Ladies Editorial Jewelry Model Watermark */}
                  <img
                    src={ladyEditorialVelvetGoldImg}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top opacity-[0.2] mix-blend-luminosity"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120205]/94 via-[#26050B]/74 to-[#140D0B]/45"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <AdnexGoldEmblem className="w-9 h-12 shrink-0 bg-transparent border-0 rounded-none" />
                      <div>
                        <span className="block font-editorial-serif text-sm font-bold tracking-[0.18em] text-[#DFC8A6]">
                          ADNEX JEWELLERY
                        </span>
                        <span className="block text-[9.5px] font-mono text-[#C8AD88]">
                          adnexsolution.com · Muscat, Oman
                        </span>
                      </div>
                    </div>
                    <span className="font-amiri text-base text-[#DFC8A6]" dir="rtl">
                      أدنيكس للمجوهرات
                    </span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-3 pt-2">
                    <div>
                      <span className="block font-editorial-serif text-lg font-semibold text-[#F5F3EF]">
                        Adnan Thottathil
                      </span>
                      <span className="block text-[10px] text-[#C8AD88]">
                        Founder · ADNEX Luxury Retail Systems
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBrandCardMode('vip-back')}
                      className="px-3 py-1 rounded-full text-[10px] font-bold btn-champagne-bronze inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>QR</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative rounded-2xl p-4 overflow-hidden bg-gradient-to-br from-[#2A050B] via-[#1C0408] to-[#0E0707] shadow-[0_22px_46px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(255,235,205,0.18)] text-[#F5F3EF] aspect-[16/9] flex items-center justify-between gap-4">
                  {/* Subtle Low-Opacity Ladies Couture Watermark on Business Profile */}
                  <img
                    src={emeraldModelNecklaceImg}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-top opacity-[0.17] mix-blend-luminosity"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120205]/96 via-[#26050B]/84 to-[#120205]/78"
                  />

                  <div className="relative z-10 space-y-2 flex-1 min-w-0 text-xs">
                    <div className="flex items-center gap-2">
                      <AdnexGoldEmblem className="w-6 h-8 shrink-0 bg-transparent border-0 rounded-none" />
                      <span className="block text-[9.5px] font-mono uppercase tracking-[0.2em] text-[#DFC8A6]">
                        {isAr ? 'أدنيكس · تواصل مباشر' : 'ADNEX · Direct Concierge'}
                      </span>
                    </div>
                    <a
                      href="https://wa.me/96898675132"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-[#DFC8A6] hover:underline truncate"
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                      <span>+968 9867 5132</span>
                    </a>
                    <a
                      href="mailto:contactadnex@gmail.com"
                      className="flex items-center gap-1.5 text-[#C4D0CB] hover:text-[#DFC8A6] truncate"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>contactadnex@gmail.com</span>
                    </a>
                    <div className="flex items-center gap-1 text-[10px] text-[#C8AD88]">
                      <Check className="w-3 h-3" />
                      <span>{isAr ? 'عُمان والخليج' : 'Muscat, Oman & GCC Verified'}</span>
                    </div>
                  </div>

                  <div className="relative z-10 p-2 surface-7d-well rounded-xl shrink-0 text-center">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=d4af37&bgcolor=04221b&data=https%3A%2F%2Fadnexsolution.online"
                      alt="ADNEX VIP Profile QR"
                      className="w-16 h-16 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <span className="block text-[7.5px] font-mono text-[#DFC8A6] mt-1">SCAN VIP</span>
                  </div>
                </div>
              )}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
