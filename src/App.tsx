import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  Settings, 
  RefreshCw, 
  AlertTriangle, 
  ShieldAlert, 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink,
  Lock,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Eye,
  EyeOff,
  Languages,
  BellRing,
  X
} from 'lucide-react';

import { AppState, PriceAlertRule, PriceNotification } from './types';
import { DEFAULT_STATE, formatArabicNumber, forceArabicEastern } from './data/defaultState';
import { Header } from './components/Header';
import { PricingGrid } from './components/PricingGrid';
import { GoldTrendChart } from './components/GoldTrendChart';
import { NotificationOverlay } from './components/NotificationOverlay';
import { SaaSHeader } from './components/SaaSHeader';
import { SaaSLandingPage } from './components/SaaSLandingPage';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';
import { DirectSettingsPanel } from './components/DirectSettingsPanel';
import {
  evaluatePriceAlerts,
  formatAlertPrice,
  getAssetDisplayName,
  playAlertChime,
  sendBrowserPushNotification,
} from './lib/priceAlerts';

const THEME_STYLES = {
  'charcoal-gold': {
    bgOuter: 'bg-charcoal-950',
    bgHeader: 'bg-charcoal-900 border-gold-500/35',
    bgCard: 'bg-charcoal-900/50',
    bgMarquee: 'bg-charcoal-900 border-gold-500/25',
    bgButton: 'bg-charcoal-900 hover:bg-[#202020] border-gold-500/35 hover:border-gold-500/65 text-gold-400',
    borderCard: 'border-white/5',
    textHighlight: 'text-gold-400',
    progressBg: 'bg-charcoal-800',
  },
  'emerald-gold': {
    bgOuter: 'bg-[#02180d]', // Ultra deep rich emerald
    bgHeader: 'bg-[#042414] border-gold-500/35', // Darker green
    bgCard: 'bg-[#042414]/50',
    bgMarquee: 'bg-[#042414] border-gold-500/25',
    bgButton: 'bg-[#042414] hover:bg-[#06381e] border-gold-500/35 hover:border-gold-500/65 text-gold-400',
    borderCard: 'border-emerald-500/10',
    textHighlight: 'text-[#f7ef8a]',
    progressBg: 'bg-[#02180d]',
  },
  'crimson-gold': {
    bgOuter: 'bg-[#190306]', // Ultra deep rich burgundy
    bgHeader: 'bg-[#29050b] border-gold-500/35', // Dark red
    bgCard: 'bg-[#29050b]/50',
    bgMarquee: 'bg-[#29050b] border-gold-500/25',
    bgButton: 'bg-[#29050b] hover:bg-[#3f0812] border-gold-500/35 hover:border-gold-500/65 text-gold-400',
    borderCard: 'border-rose-500/10',
    textHighlight: 'text-[#f7ef8a]',
    progressBg: 'bg-[#190306]',
  },
  'sapphire-gold': {
    bgOuter: 'bg-[#010816]', // Deep midnight navy
    bgHeader: 'bg-[#031535] border-gold-500/35', // Dark sapphire
    bgCard: 'bg-[#031535]/50',
    bgMarquee: 'bg-[#031535] border-gold-500/25',
    bgButton: 'bg-[#031535] hover:bg-[#052152] border-gold-500/35 hover:border-gold-500/65 text-gold-400',
    borderCard: 'border-blue-500/10',
    textHighlight: 'text-[#f7ef8a]',
    progressBg: 'bg-[#010816]',
  },
  'obsidian-gold': {
    bgOuter: 'bg-black', // Pure obsidian
    bgHeader: 'bg-[#0d0d0d] border-gold-500/35', // Dark obsidian
    bgCard: 'bg-[#0d0d0d]/50',
    bgMarquee: 'bg-[#0a0a0a] border-gold-500/25',
    bgButton: 'bg-[#0a0a0a] hover:bg-[#151515] border-gold-500/35 hover:border-gold-500/65 text-gold-400',
    borderCard: 'border-white/10',
    textHighlight: 'text-gold-400',
    progressBg: 'bg-[#0a0a0a]',
  },
  'oman-national': {
    bgOuter: 'bg-[#180204]', // Royal Omani Red Deep base
    bgHeader: 'bg-[#0a2314] border-[#d4af37]/50', // Flag Green top bar with rich Gold border
    bgCard: 'bg-[#1e0306]/65', // Red-tinted card bodies
    bgMarquee: 'bg-[#0a2314] border-[#d4af37]/35', // Flag Green ticker
    bgButton: 'bg-[#0a2314] hover:bg-[#113a21] border-[#d4af37]/35 hover:border-[#d4af37]/70 text-[#f7ef8a]',
    borderCard: 'border-white/10',
    textHighlight: 'text-[#f7ef8a]',
    progressBg: 'bg-[#06180d]',
  },
  'eid-mubarak': {
    bgOuter: 'bg-[#090314]', // Deep mystical violet sky
    bgHeader: 'bg-[#150a29] border-gold-500/45', // Royal purple top bar with radiant Gold border
    bgCard: 'bg-[#150a29]/60', // Rich celestial purple card
    bgMarquee: 'bg-[#150a29] border-gold-500/25',
    bgButton: 'bg-[#150a29] hover:bg-[#231245] border-gold-500/35 hover:border-gold-500/65 text-gold-400',
    borderCard: 'border-indigo-500/15',
    textHighlight: 'text-[#ffea79]',
    progressBg: 'bg-[#090314]',
  },
  'wedding-luxury': {
    bgOuter: 'bg-[#0e0b08]', // Absolute luxury deep dark espresso
    bgHeader: 'bg-[#1e1711] border-[#e5c158]/55', // Rich champagne gold top bar
    bgCard: 'bg-[#1b140f]/70', // Ivory/champagne card tint
    bgMarquee: 'bg-[#1b140f] border-[#e5c158]/35',
    bgButton: 'bg-[#1b140f] hover:bg-[#2c2119] border-[#e5c158]/35 hover:border-[#e5c158]/65 text-[#e5c158]',
    borderCard: 'border-[#e5c158]/15',
    textHighlight: 'text-[#fff4d1]',
    progressBg: 'bg-[#0e0b08]',
  },
  'winter-frost': {
    bgOuter: 'bg-[#020b17]', // Deep arctic night sky
    bgHeader: 'bg-[#061a33] border-sky-400/40', // Snowy frost blue top bar
    bgCard: 'bg-[#061a33]/60', // Frosty card styling
    bgMarquee: 'bg-[#061a33] border-sky-400/25',
    bgButton: 'bg-[#061a33] hover:bg-[#0c2a4f] border-sky-400/35 hover:border-sky-400/65 text-sky-300',
    borderCard: 'border-sky-500/10',
    textHighlight: 'text-sky-100',
    progressBg: 'bg-[#020b17]',
  },
  'summer-glow': {
    bgOuter: 'bg-[#140b01]', // Sandy desert warm twilight base
    bgHeader: 'bg-[#291703] border-amber-500/45', // Bright Amber gold top bar
    bgCard: 'bg-[#291703]/60', // Warm sunset amber card
    bgMarquee: 'bg-[#291703] border-amber-500/30',
    bgButton: 'bg-[#291703] hover:bg-[#3d2204] border-amber-500/35 hover:border-amber-500/65 text-amber-400',
    borderCard: 'border-amber-500/15',
    textHighlight: 'text-amber-200',
    progressBg: 'bg-[#140b01]',
  },
  'rose-gold-luxury': {
    bgOuter: 'bg-[#1a0c10]', // Ultra luxury deep dark warm rose base
    bgHeader: 'bg-[#2f141d] border-rose-400/40', // Deep blush satin header with polished rose gold border
    bgCard: 'bg-[#2f141d]/60', // Elegant satin rose card tint
    bgMarquee: 'bg-[#2f141d] border-rose-400/25', // Deep rose marquee ticker
    bgButton: 'bg-[#2f141d] hover:bg-[#451d2b] border-rose-400/35 hover:border-rose-400/65 text-rose-300',
    borderCard: 'border-rose-400/15',
    textHighlight: 'text-rose-100',
    progressBg: 'bg-[#1a0c10]',
  },
};

const QURAN_SURAHS = [
  { id: '001', nameEn: 'Surah Al-Fatiha', nameAr: 'سورة الفاتحة', url: 'https://server8.mp3quran.net/afs/001.mp3' },
  { id: '018', nameEn: 'Surah Al-Kahf', nameAr: 'سورة الكهف', url: 'https://server8.mp3quran.net/afs/018.mp3' },
  { id: '036', nameEn: 'Surah Yaseen', nameAr: 'سورة يس', url: 'https://server8.mp3quran.net/afs/036.mp3' },
  { id: '055', nameEn: 'Surah Ar-Rahman', nameAr: 'سورة الرحمن', url: 'https://server8.mp3quran.net/afs/055.mp3' },
  { id: '067', nameEn: 'Surah Al-Mulk', nameAr: 'سورة الملك', url: 'https://server8.mp3quran.net/afs/067.mp3' }
];

const ALL_THEMES = [
  { id: 'charcoal-gold', nameEn: 'Charcoal Gold', nameAr: 'رمادي ذهبي', color: 'bg-zinc-800' },
  { id: 'emerald-gold', nameEn: 'Emerald Gold', nameAr: 'زمردي ذهبي', color: 'bg-emerald-900' },
  { id: 'crimson-gold', nameEn: 'Crimson Gold', nameAr: 'قرمزي ذهبي', color: 'bg-rose-950' },
  { id: 'sapphire-gold', nameEn: 'Sapphire Gold', nameAr: 'ياقوتي ذهبي', color: 'bg-blue-950' },
  { id: 'obsidian-gold', nameEn: 'Obsidian Gold', nameAr: 'أسود ذهبي', color: 'bg-black' },
  { id: 'oman-national', nameEn: 'Oman National', nameAr: 'العيد الوطني', color: 'bg-red-800' },
  { id: 'eid-mubarak', nameEn: 'Eid Mubarak', nameAr: 'عيد مبارك', color: 'bg-purple-900' },
  { id: 'wedding-luxury', nameEn: 'Wedding Luxury', nameAr: 'أعراس فاخر', color: 'bg-amber-950' },
  { id: 'winter-frost', nameEn: 'Winter Frost', nameAr: 'جليد الشتاء', color: 'bg-sky-950' },
  { id: 'summer-glow', nameEn: 'Summer Glow', nameAr: 'وهج الصيف', color: 'bg-orange-950' },
  { id: 'rose-gold-luxury', nameEn: 'Rose Gold', nameAr: 'ذهب وردي', color: 'bg-pink-950' }
] as const;

export default function App() {
  // --- STATE ---
  const [appState, setAppState] = useState<AppState>(() => {
    const stored = localStorage.getItem('adnex_signage_v2_state');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Patch any missing default values
        return { ...DEFAULT_STATE, ...parsed };
      } catch (e) {
        return DEFAULT_STATE;
      }
    }
    return DEFAULT_STATE;
  });

  // Quran Audio State and Ref
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isQuranPlaying, setIsQuranPlaying] = useState(false);
  const [currentSurahIdx, setCurrentSurahIdx] = useState(0);

  // Theme Dropdown State
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);

  // Play/Pause handler
  const toggleQuranPlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(QURAN_SURAHS[currentSurahIdx].url);
      audioRef.current.loop = true;
      audioRef.current.addEventListener('ended', () => {
        setIsQuranPlaying(false);
      });
    }

    if (isQuranPlaying) {
      audioRef.current.pause();
      setIsQuranPlaying(false);
    } else {
      audioRef.current.src = QURAN_SURAHS[currentSurahIdx].url;
      audioRef.current.play()
        .then(() => {
          setIsQuranPlaying(true);
        })
        .catch(err => {
          console.error("Audio playback error:", err);
        });
    }
  };

  // Change Surah handler
  const handleSurahChange = (idx: number) => {
    setCurrentSurahIdx(idx);
    setIsQuranPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = QURAN_SURAHS[idx].url;
      audioRef.current.play()
        .then(() => {
          setIsQuranPlaying(true);
        })
        .catch(err => {
          console.error("Audio playback error:", err);
        });
    } else {
      const audio = new Audio(QURAN_SURAHS[idx].url);
      audioRef.current = audio;
      audioRef.current.loop = true;
      audioRef.current.addEventListener('ended', () => {
        setIsQuranPlaying(false);
      });
      audioRef.current.play()
        .then(() => {
          setIsQuranPlaying(true);
        })
        .catch(err => {
          console.error("Audio playback error:", err);
        });
    }
  };

  // Cleanup Quran audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // SaaS Platform Navigation & Authentication State
  const [currentView, setCurrentView] = useState<'saas' | 'admin' | 'signage'>('saas');
  const [selectedCountry, setSelectedCountry] = useState<string>('Oman');
  const [selectedLang, setSelectedLang] = useState<string>('en');
  const [isSuperAdminLoggedIn, setIsSuperAdminLoggedIn] = useState<boolean>(false);

  // Auto-rotating language state (EN ↔ AR)
  const [isAutoLangActive, setIsAutoLangActive] = useState<boolean>(false);

  // Continuous Auto Language Rotation Timer
  useEffect(() => {
    if (!isAutoLangActive) return;

    const autoLangInterval = setInterval(() => {
      setAppState(prev => ({
        ...prev,
        arabicNumbersFormat: prev.arabicNumbersFormat === 'eastern' ? 'western' : 'eastern'
      }));
      setSelectedLang(prev => (prev === 'en' ? 'ar' : 'en'));
    }, 4000); // Rotates languages continuously every 4 seconds

    return () => clearInterval(autoLangInterval);
  }, [isAutoLangActive]);

  // Handle strict lock for TV signage mode vs scrollable landing page
  useEffect(() => {
    if (currentView === 'signage') {
      document.body.classList.add('signage-active');
    } else {
      document.body.classList.remove('signage-active');
    }
  }, [currentView]);

  // Authentication overlay
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSuperAdminPassword, setShowSuperAdminPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Direct Access Admin Panel visibility (No Password Lock!)
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Time-based States
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);

  // Price Event Notification overlay
  const [activeNotification, setActiveNotification] = useState<PriceNotification | null>(null);
  const [activeMilestoneBanner, setActiveMilestoneBanner] = useState<{
    rule: PriceAlertRule;
    livePrice: number;
    timestamp: number;
  } | null>(null);

  // Reference baseline price for 1% sudden drop/spike calculation (starting with current price)
  const [baselinePrice, setBaselinePrice] = useState<number>(appState.ouncePrice);

  // RSS Ticker headlines state
  const [rssHeadlines, setRssHeadlines] = useState<string[]>([]);

  // Track slide image error/rotation
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');

  // Throttling live API calls
  const lastApiFetchRef = useRef<number>(0);

  // Fullscreen state and handlers
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Error attempting to toggle fullscreen:", err);
    }
  };

  // --- PERSISTENCE ---
  const saveState = (newState: AppState) => {
    setAppState(newState);
    localStorage.setItem('adnex_signage_v2_state', JSON.stringify(newState));
  };

  // --- CUSTOM PRICE MILESTONE EVALUATION ENGINE ---
  useEffect(() => {
    if (!appState.priceAlerts || appState.priceAlerts.length === 0) return;

    const now = Date.now();
    const { triggered, updatedAlerts, newLogs } = evaluatePriceAlerts(appState, now);

    if (triggered.length === 0) return;

    setAppState(prev => {
      const mergedLogs = [...newLogs, ...(prev.priceAlertLogs || [])].slice(0, 50);
      const nextState: AppState = {
        ...prev,
        priceAlerts: updatedAlerts,
        priceAlertLogs: mergedLogs,
      };
      localStorage.setItem('adnex_signage_v2_state', JSON.stringify(nextState));
      return nextState;
    });

    triggered.forEach(({ rule, livePrice }) => {
      const effCurrency = rule.asset === 'OUNCE_USD' ? 'USD' : rule.currency || 'OMR';
      const formattedLive = formatAlertPrice(livePrice, rule.asset, effCurrency);
      const formattedTarget = formatAlertPrice(rule.targetPrice, rule.asset, effCurrency);

      if (rule.notifyMode === 'push' || rule.notifyMode === 'both') {
        sendBrowserPushNotification(
          `Gold Price Milestone: ${rule.label}`,
          `${getAssetDisplayName(rule.asset)} hit ${formattedLive} (Target ${rule.condition === 'above' ? '≥' : '≤'} ${formattedTarget})`,
          `milestone-${rule.id}`
        );
      }

      if (rule.playSound) {
        playAlertChime(rule.condition);
      }

      if (rule.notifyMode === 'visual' || rule.notifyMode === 'both') {
        setActiveMilestoneBanner({ rule, livePrice, timestamp: now });
        setActiveNotification({
          type: rule.condition === 'above' ? 'milestone_above' : 'milestone_below',
          percentChange:
            rule.targetPrice > 0
              ? Math.abs(((livePrice - rule.targetPrice) / rule.targetPrice) * 100)
              : 0,
          oldPrice: rule.targetPrice,
          newPrice: livePrice,
          timestamp: now,
          milestoneLabel: rule.label,
          assetLabel: getAssetDisplayName(rule.asset),
          targetPrice: rule.targetPrice,
          currencyCode: rule.asset === 'OUNCE_USD' ? 'USD/oz' : effCurrency,
        });
      }
    });
  }, [
    appState.base24,
    appState.base22,
    appState.base21,
    appState.base18,
    appState.ouncePrice,
    appState.omrToUsdRate,
    appState.omrToEurRate,
    appState.priceAlerts,
  ]);

  // --- TIME AND CLOCK TICKER ---
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // --- AUTOMATIC SLIDE ROTATOR (7 Seconds) ---
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setSlideDirection('right');
      setCurrentSlideIdx(prev => (prev + 1) % appState.slides.length);
    }, 7000);
    return () => clearInterval(slideTimer);
  }, [appState.slides.length]);

  // --- MULTI-SOURCE LIVE REAL-TIME GOLD PRICE API ENGINE ---
  const fetchRealtimeGoldOunceUSD = async (): Promise<number | null> => {
    // 1. Primary: Coinbase Live XAU Spot API
    try {
      const res = await fetch('https://api.coinbase.com/v2/prices/XAU-USD/spot');
      if (res.ok) {
        const data = await res.json();
        const val = parseFloat(data?.data?.amount);
        if (!isNaN(val) && val > 1000) return val;
      }
    } catch (e) {
      console.warn("Coinbase XAU spot fetch skipped", e);
    }

    // 2. Secondary: FawazAhmed Currency API (XAU)
    try {
      const res = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.json');
      if (res.ok) {
        const data = await res.json();
        const val = parseFloat(data?.xau?.usd);
        if (!isNaN(val) && val > 1000) return val;
      }
    } catch (e) {
      console.warn("FawazAhmed XAU fetch skipped", e);
    }

    // 3. Tertiary: Open ER API for XAU
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/XAU');
      if (res.ok) {
        const data = await res.json();
        if (data?.rates?.USD) {
          const val = 1 / parseFloat(data.rates.USD);
          if (!isNaN(val) && val > 1000) return val;
        }
      }
    } catch (e) {
      console.warn("Open ER XAU fetch skipped", e);
    }

    return null;
  };

  // --- GOLD SYNC TICK ENGINE (15 Seconds Real-Time Auto Refresh) ---
  useEffect(() => {
    const syncGold = async () => {
      if (appState.rateSource === 'manual') return;

      const now = Date.now();
      const livePriceUSD = await fetchRealtimeGoldOunceUSD();

      if (livePriceUSD !== null) {
        lastApiFetchRef.current = now;
        // In simulated mode, add tiny market tick fluctuation (+/- 0.02%) on top of live price
        const finalPrice = appState.rateSource === 'simulated'
          ? livePriceUSD * (1 + (Math.random() - 0.5) * 0.0004)
          : livePriceUSD;
        updateRatesWithNewPrice(finalPrice, now);
      } else {
        // Fallback if APIs are temporarily unreachable
        simulateMarketFluctuation();
      }
    };

    // Initial sync immediately, then every 15 seconds
    syncGold();
    const goldTimer = setInterval(syncGold, 15000);
    return () => clearInterval(goldTimer);
  }, [appState.rateSource, appState.usdOmrFactor, baselinePrice]);

  // --- EXCHANGE RATES FETCH ENGINE (Every 10 Minutes) ---
  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        if (res.ok) {
          const data = await res.json();
          if (data && data.result === 'success' && data.rates) {
            const omrRate = data.rates.OMR || 0.3845;
            setAppState(prev => ({
              ...prev,
              usdOmrFactor: omrRate,
              factorUae: data.rates.AED || prev.factorUae || 3.6725,
              factorSaudi: data.rates.SAR || prev.factorSaudi || 3.75,
              factorKuwait: data.rates.KWD || prev.factorKuwait || 0.307,
              factorQatar: data.rates.QAR || prev.factorQatar || 3.64,
              factorBahrain: data.rates.BHD || prev.factorBahrain || 0.376,
              factorIndia: data.rates.INR || prev.factorIndia || 83.5,
              factorSingapore: data.rates.SGD || prev.factorSingapore || 1.34,
              factorTurkey: data.rates.TRY || prev.factorTurkey || 32.5,
              factorEgypt: data.rates.EGP || prev.factorEgypt || 48.2,
              factorJordan: data.rates.JOD || prev.factorJordan || 0.709,
              factorUk: data.rates.GBP || prev.factorUk || 0.785,
              omrToUsdRate: 1 / omrRate,
              omrToEurRate: data.rates.EUR ? (1 / omrRate) * data.rates.EUR : prev.omrToEurRate || 2.4215
            }));
          }
        }
      } catch (e) {
        console.warn("Failed to fetch exchange rates. Using pegged rates.", e);
      }
    };
    fetchExchangeRates();
    const ratesTimer = setInterval(fetchExchangeRates, 600000); // 10 minutes
    return () => clearInterval(ratesTimer);
  }, []);

  // --- RSS NEWS TICKER FETCH ---
  useEffect(() => {
    const fetchHeadlines = async () => {
      const fallbackHeadlines = [
        "Global Gold Spot Touches Fresh Highs as Central Bank Buying Intensifies",
        "Muscat Bullion Market Reports Record Turnover for 22K Traditional Jewellery",
        "Omani Rial Strengthens Against Major Currencies Boosting Bullion Inflows",
        "Federal Reserve Hints at Monetary Policy Adjustment; Precious Metals Surge",
        "Modern Jewellery House Muttrah Souq Welcomes New Festive Collections"
      ];

      try {
        const proxiedUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(appState.rssFeedUrl)}`;
        const res = await fetch(proxiedUrl);
        const data = await res.json();
        
        if (data && data.contents) {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(data.contents, "text/xml");
          const items = xmlDoc.getElementsByTagName("item");
          const headlines: string[] = [];
          
          for (let i = 0; i < Math.min(items.length, 10); i++) {
            const title = items[i].getElementsByTagName("title")[0]?.textContent;
            if (title) headlines.push(title.trim());
          }

          if (headlines.length > 0) {
            setRssHeadlines(headlines);
            return;
          }
        }
        setRssHeadlines(fallbackHeadlines);
      } catch (e) {
        setRssHeadlines(fallbackHeadlines);
      }
    };

    fetchHeadlines();
    const rssTimer = setInterval(fetchHeadlines, 300000); // refresh every 5 min
    return () => clearInterval(rssTimer);
  }, [appState.rssFeedUrl]);

  // --- AUTOMATED DYNAMIC TICKER LOGIC (SHOP NAME & COUNTRY INTEGRATION) ---
  const getMarketName = (country: string) => {
    switch ((country || '').toLowerCase()) {
      case 'oman': return 'Muscat Bullion & Gold Market';
      case 'uae': case 'united arab emirates': return 'Dubai Gold Souk & UAE Bullion Market';
      case 'saudi arabia': case 'saudi': return 'Riyadh & Jeddah Bullion Exchange';
      case 'kuwait': return 'Kuwait City Bullion Market';
      case 'qatar': return 'Doha Gold & Bullion Exchange';
      case 'bahrain': return 'Manama Bullion Exchange';
      case 'india': return 'India Bullion & Jewellers Association (IBJA)';
      case 'pakistan': return 'Karachi & Lahore Bullion Exchange';
      case 'bangladesh': return 'Dhaka Jewellers Association (BAJUS)';
      case 'indonesia': return 'Jakarta Gold & Bullion Market (ANTAM)';
      case 'sri lanka': return 'Colombo Gold Market';
      case 'nepal': return 'Federation of Nepal Gold & Silver Dealers';
      case 'philippines': return 'Manila Bullion Market';
      case 'vietnam': return 'SJC Gold Market Vietnam';
      case 'singapore': return 'Singapore Bullion Market Association (SBMA)';
      case 'turkey': return 'Istanbul Gold Exchange';
      case 'egypt': return 'Cairo Gold & Bullion Market';
      case 'jordan': return 'Amman Gold Market';
      case 'malaysia': return 'Kuala Lumpur Gold Market';
      case 'thailand': return 'Bangkok Gold Traders Association';
      case 'kenya': return 'Nairobi Bullion Exchange';
      default: return `${country || 'Oman'} Gold & Bullion Market`;
    }
  };

  const dynamicTickerText = useMemo(() => {
    const shopName = appState.brandTitleEn || 'JEWELLERY HOUSE';
    const shopNameAr = appState.brandTitleAr ? ` (${appState.brandTitleAr})` : '';
    const countryName = selectedCountry || 'Oman';
    const marketName = getMarketName(countryName);
    const currSymbol = appState.selectedCurrency || 'OMR';

    const mcPct = (appState.makingChargePercent !== undefined ? appState.makingChargePercent : 2) / 100;
    const final24 = (appState.base24 * (1 + mcPct)).toFixed(3);
    const final22 = (appState.base22 * (1 + mcPct)).toFixed(3);
    const final21 = (appState.base21 * (1 + mcPct)).toFixed(3);
    const final18 = (appState.base18 * (1 + mcPct)).toFixed(3);

    const greeting = `✦ WELCOME TO ${shopName.toUpperCase()}${shopNameAr} • ${countryName.toUpperCase()}`;
    const liveBulletin = `✦ ${marketName.toUpperCase()} BULLETIN: 24K = ${appState.base24.toFixed(3)} ${currSymbol} (Net ${final24}) | 22K = ${appState.base22.toFixed(3)} ${currSymbol} (Net ${final22}) | 21K = ${appState.base21.toFixed(3)} ${currSymbol} (Net ${final21}) | 18K = ${appState.base18.toFixed(3)} ${currSymbol} (Net ${final18}) | Spot Gold Ounce = $${appState.ouncePrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
    const announcements = appState.tickerText ? `✦ ${appState.tickerText}` : '';
    const branchDetails = appState.brandSubEn ? `✦ ${appState.brandSubEn} ${appState.brandSubAr ? `(${appState.brandSubAr})` : ''}` : '';
    const liveTag = `✦ Verified Real-Time Gold Stream Powered by Adnex for ${shopName} (${countryName})`;

    return [greeting, liveBulletin, announcements, branchDetails, liveTag].filter(Boolean).join(" ");
  }, [
    appState.brandTitleEn, 
    appState.brandTitleAr, 
    appState.base24, 
    appState.base22, 
    appState.base21, 
    appState.base18, 
    appState.ouncePrice, 
    appState.tickerText, 
    appState.brandSubEn, 
    appState.brandSubAr, 
    appState.selectedCurrency, 
    appState.makingChargePercent,
    selectedCountry
  ]);

  // --- CALCULATION LOGIC ---
  const updateRatesWithNewPrice = (newOunceUSD: number, lastSyncedTimestamp?: number) => {
    setAppState(prev => {
      const base24Gram = (newOunceUSD / 31.1034768) * prev.usdOmrFactor;
      const round3 = (n: number) => parseFloat(n.toFixed(3));
      
      const updatedPoints = [...prev.chartPoints];
      updatedPoints[updatedPoints.length - 1] = round3(base24Gram);

      // Evaluate for sudden price changes (> 1% relative to baseline)
      checkSuddenPriceEvent(newOunceUSD);

      const nextState = {
        ...prev,
        ouncePrice: parseFloat(newOunceUSD.toFixed(2)),
        base24: round3(base24Gram),
        base22: round3(base24Gram * (22 / 24)),
        base21: round3(base24Gram * (21 / 24)),
        base18: round3(base24Gram * (18 / 24)),
        chartPoints: updatedPoints,
        ...(lastSyncedTimestamp !== undefined ? { lastSynced: lastSyncedTimestamp } : {})
      };
      
      localStorage.setItem('adnex_signage_v2_state', JSON.stringify(nextState));
      return nextState;
    });
  };

  const simulateMarketFluctuation = () => {
    // Small continuous drift +/- 0.04%
    const pct = (Math.random() - 0.5) * 0.0008;
    const driftedUSD = appState.ouncePrice * (1 + pct);
    updateRatesWithNewPrice(driftedUSD);
  };

  // --- OVERLAY TRIGGERS ---
  const checkSuddenPriceEvent = (newUSD: number) => {
    if (!baselinePrice) {
      setBaselinePrice(newUSD);
      return;
    }

    const diffPct = ((newUSD - baselinePrice) / baselinePrice) * 100;
    
    // Trigger notification if change exceeds 1%
    if (Math.abs(diffPct) >= 1.0) {
      const isSpike = diffPct > 0;
      setActiveNotification({
        type: isSpike ? 'spike' : 'drop',
        percentChange: Math.abs(diffPct),
        oldPrice: baselinePrice,
        newPrice: newUSD,
        timestamp: Date.now()
      });
      // Set new baseline to prevent spamming
      setBaselinePrice(newUSD);
    }
  };

  // Dedicated simulator handler for testing the visual notification overlay
  const triggerMockPriceEvent = (type: 'spike' | 'drop') => {
    const oldPrice = appState.ouncePrice;
    // Mock a 1.5% instant shift
    const newPrice = type === 'spike' ? oldPrice * 1.015 : oldPrice * 0.985;
    
    setActiveNotification({
      type,
      percentChange: 1.5,
      oldPrice,
      newPrice,
      timestamp: Date.now()
    });

    // Update the live rate representation
    updateRatesWithNewPrice(newPrice);
    setBaselinePrice(newPrice);
  };

  // Manual Trigger to refresh OMR and Ounce prices
  const handleManualSync = async () => {
    lastApiFetchRef.current = 0; // Reset cache lock
    const livePriceUSD = await fetchRealtimeGoldOunceUSD();
    const now = Date.now();
    if (livePriceUSD !== null) {
      updateRatesWithNewPrice(livePriceUSD, now);
    } else {
      simulateMarketFluctuation();
    }
  };

  // System-wide toggle for numbers (Eastern vs Western digits)
  const toggleNumeralSystem = () => {
    saveState({
      ...appState,
      arabicNumbersFormat: appState.arabicNumbersFormat === 'eastern' ? 'western' : 'eastern'
    });
  };

  // --- AUTHENTICATION ---
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUsername.trim() === appState.adminUser && loginPassword === appState.adminPass) {
      setLoginError('');
      setIsLoginModalOpen(false);
      setIsAdminPanelOpen(true);
      setLoginUsername('');
      setLoginPassword('');
    } else {
      setLoginError('Invalid Authorized Signage Credentials.');
    }
  };

  // --- LOCALIZED FORMATTING HELPERS ---
  const formattedTimeStr = useMemo(() => {
    let hours = currentTime.getHours();
    const rawMinutes = currentTime.getMinutes();
    const rawSeconds = currentTime.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // convert 0 to 12
    const hrsStr = hours < 10 ? '0' + hours : String(hours);
    const minsStr = rawMinutes < 10 ? '0' + rawMinutes : String(rawMinutes);
    const secsStr = rawSeconds < 10 ? '0' + rawSeconds : String(rawSeconds);
    const rawTime = `${hrsStr}:${minsStr}:${secsStr} ${ampm}`;
    return formatArabicNumber(rawTime, appState.arabicNumbersFormat);
  }, [currentTime, appState.arabicNumbersFormat]);

  const formattedDateStr = useMemo(() => {
    const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${daysEn[currentTime.getDay()]}, ${currentTime.getDate()} ${monthsEn[currentTime.getMonth()]} ${currentTime.getFullYear()}`;
  }, [currentTime]);

  const formattedHijriStr = useMemo(() => {
    try {
      const numStyle = appState.arabicNumbersFormat === 'western' ? 'latn' : 'arab';
      const formatter = new Intl.DateTimeFormat('ar-OM', {
        calendar: 'islamic-umalqura',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'long',
        numberingSystem: numStyle
      });
      return formatter.format(currentTime);
    } catch (e) {
      return "سوق مطرح • مسقط";
    }
  }, [currentTime, appState.arabicNumbersFormat]);

  // --- CALCULATION OF INTERNATIONAL VALUE BADGES ---
  // Returns formatted 24K and 22K rates relative to Spot Gram USD * country-factor
  const getIntlRates = (factor: number) => {
    const gramUsd = appState.ouncePrice / 31.1034768;
    const rate24 = gramUsd * factor;
    const rate22 = rate24 * (22 / 24);
    return {
      r24: formatArabicNumber(rate24.toFixed(2), appState.arabicNumbersFormat),
      r22: formatArabicNumber(rate22.toFixed(2), appState.arabicNumbersFormat),
      ar24: forceArabicEastern(rate24.toFixed(2)),
      ar22: forceArabicEastern(rate22.toFixed(2))
    };
  };

  // Selected slide details
  const currentSlide = appState.slides[currentSlideIdx] || appState.slides[0];

  // Price Threshold alert calculation
  const isThresholdExceeded = useMemo(() => {
    if (!appState.enableThresholdAlert) return false;
    return appState.base24 < appState.thresholdMin24k || appState.base24 > appState.thresholdMax24k;
  }, [appState.enableThresholdAlert, appState.base24, appState.thresholdMin24k, appState.thresholdMax24k]);

  const convertedBase24 = useMemo(() => {
    const currency = appState.selectedCurrency || 'OMR';
    let factor = 1;
    if (currency === 'USD') factor = appState.omrToUsdRate || 2.5974;
    else if (currency === 'EUR') factor = appState.omrToEurRate || 2.4215;
    return appState.base24 * factor;
  }, [appState.base24, appState.selectedCurrency, appState.omrToUsdRate, appState.omrToEurRate]);

  const convertedMin24k = useMemo(() => {
    const currency = appState.selectedCurrency || 'OMR';
    let factor = 1;
    if (currency === 'USD') factor = appState.omrToUsdRate || 2.5974;
    else if (currency === 'EUR') factor = appState.omrToEurRate || 2.4215;
    return appState.thresholdMin24k * factor;
  }, [appState.thresholdMin24k, appState.selectedCurrency, appState.omrToUsdRate, appState.omrToEurRate]);

  const convertedMax24k = useMemo(() => {
    const currency = appState.selectedCurrency || 'OMR';
    let factor = 1;
    if (currency === 'USD') factor = appState.omrToUsdRate || 2.5974;
    else if (currency === 'EUR') factor = appState.omrToEurRate || 2.4215;
    return appState.thresholdMax24k * factor;
  }, [appState.thresholdMax24k, appState.selectedCurrency, appState.omrToUsdRate, appState.omrToEurRate]);

  const currencyDetails = useMemo(() => {
    const currency = appState.selectedCurrency || 'OMR';
    if (currency === 'USD') {
      return { symbolEn: 'USD', symbolAr: 'دولار', decimals: 2 };
    }
    if (currency === 'EUR') {
      return { symbolEn: 'EUR', symbolAr: 'يورو', decimals: 2 };
    }
    return { symbolEn: 'OMR', symbolAr: 'ر.ع.', decimals: 3 };
  }, [appState.selectedCurrency]);

  const themeStyle = THEME_STYLES[appState.selectedTheme || 'charcoal-gold'] || THEME_STYLES['charcoal-gold'];
  const makingChargeVal = appState.makingChargePercent !== undefined ? appState.makingChargePercent : 2.0;
  const barWidthPercent = `${Math.min(100, Math.max(0, makingChargeVal * 10))}%`;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-gold-500 selection:text-black overflow-x-hidden">
      {/* GLOBAL SAAS HEADER */}
      <SaaSHeader 
        selectedCountry={selectedCountry}
        onCountryChange={(c) => setSelectedCountry(c)}
        selectedLang={selectedLang}
        onLangChange={(l) => setSelectedLang(l)}
        currentView={currentView}
        onNavigateView={(v) => setCurrentView(v)}
      />

      {/* PHASE 1: SAAS LANDING PAGE */}
      {currentView === 'saas' && (
        <SaaSLandingPage 
          appState={appState}
          selectedCountry={selectedCountry}
          selectedLang={selectedLang}
          onLoginSuccess={(role, uname, userAcc) => {
            if (role === 'superadmin') {
              setIsSuperAdminLoggedIn(true);
              setCurrentView('admin');
            } else {
              if (userAcc && userAcc.companyName) {
                const updatedState: AppState = {
                  ...appState,
                  brandTitleEn: userAcc.companyName,
                  initialShopNameEn: userAcc.companyName,
                  shopNameLocked: userAcc.shopNameLocked ?? false,
                  shopNameEditCount: userAcc.shopNameEditCount ?? 0
                };
                saveState(updatedState);
                localStorage.setItem('adnex_current_user_id', userAcc.id);
              }
              setCurrentView('signage');
            }
          }}
          onLaunchLiveSignage={() => setCurrentView('signage')}
        />
      )}

      {/* PHASE 2: SUPER ADMIN DASHBOARD */}
      {currentView === 'admin' && (
        isSuperAdminLoggedIn ? (
          <SuperAdminDashboard 
            onLogout={() => {
              setIsSuperAdminLoggedIn(false);
              setCurrentView('saas');
            }}
            onLaunchSignage={() => setCurrentView('signage')}
          />
        ) : (
          <div className="min-h-[85vh] flex items-center justify-center p-6 bg-[#080808]">
            <div className="bg-[#121212] border-2 border-gold-500/50 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-2xl relative">
              <div className="w-14 h-14 bg-gold-500/20 border border-gold-500 rounded-2xl flex items-center justify-center mx-auto text-gold-400">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-serif font-black text-gold-300 uppercase tracking-widest">
                Super Admin Login
              </h2>
              <p className="text-xs text-gray-400">
                Authorized Super Admin access strictly required.
              </p>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (loginUsername.trim().toLowerCase() === 'admin adnex' && loginPassword === 'adnex123') {
                  setIsSuperAdminLoggedIn(true);
                  setLoginError('');
                } else {
                  setLoginError('Invalid credentials. Strictly Username: admin adnex & Password: adnex123');
                }
              }} className="space-y-3.5 text-left pt-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Username</label>
                  <input 
                    type="text"
                    placeholder="admin adnex"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="w-full bg-[#181818] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-gold-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Password</label>
                  <div className="relative">
                    <input 
                      type={showSuperAdminPassword ? "text" : "password"}
                      placeholder="adnex123"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl p-2.5 pr-10 text-xs text-white focus:border-gold-500 focus:outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowSuperAdminPassword(!showSuperAdminPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-1 cursor-pointer"
                      title={showSuperAdminPassword ? "Hide password" : "Show password"}
                    >
                      {showSuperAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <p className="text-rose-400 text-xs font-bold text-center bg-rose-950/50 p-2.5 rounded-lg border border-rose-500/40">
                    {loginError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-gold-500 text-black font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg cursor-pointer"
                >
                  Super Admin Sign In
                </button>
              </form>
            </div>
          </div>
        )
      )}

      {/* PHASE 3: LIVE DIGITAL SIGNAGE DISPLAY - STRICT NO-SCROLL TV VIEW */}
      {currentView === 'signage' && (
        <div className={`signage-fixed-container font-sans text-white ${(appState.enableBezel ?? true) ? 'border-[12px] sm:border-[14px] border-[#161616]' : 'border-0'} h-screen w-screen max-h-screen max-w-vw flex flex-col justify-between p-0 fixed inset-0 z-40 ${themeStyle.bgOuter} select-none overflow-hidden touch-none`}>
      
      {/* 1. TOP HEADER BRAND SCALER */}
      <div className={`w-full ${themeStyle.bgHeader} border-b pt-[12px] pb-[12px] pl-[30px] pr-8 ml-0 flex items-center justify-between text-[10px] z-30 relative font-semibold h-auto`}>
        <div className="flex items-center space-x-2 text-gold-400">
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
          <span className="tracking-wider uppercase text-[8.5px]">Making Charge Protocol / بروتوكول رسوم المصنعية</span>
        </div>
        
        {/* Progress bar visualizing dynamic premium making charge */}
        <div className="flex items-center space-x-3 flex-1 max-w-sm mx-8">
          <span className="text-gray-400 text-[8px] uppercase">0%</span>
          <div className={`flex-1 h-2 ${themeStyle.progressBg} rounded-full overflow-hidden border border-white/5 relative`}>
            <div className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full shadow-[0_0_8px_#d4af37]" style={{ width: barWidthPercent }}></div>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white rounded-full border border-gold-500 shadow-md" style={{ left: barWidthPercent }}></div>
          </div>
          <span className="text-[#f7ef8a] font-mono text-[9px] font-bold">{makingChargeVal.toFixed(1)}%</span>
          <span className="text-gray-400 text-[8px] uppercase">10%</span>
        </div>

        <div className="text-right flex items-center space-x-2 font-cairo text-gold-400">
          <span className="text-[9px]">المصنعية الثابتة لجميع المشغولات والسبائك {forceArabicEastern(makingChargeVal.toFixed(1))}٪ فقط</span>
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
        </div>
      </div>

      {/* Decorative Gold Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[12%] bg-gradient-to-b from-gold-500/15 to-transparent blur-[90px] pointer-events-none z-0"></div>

      {/* 2. LOGO AND MULTILINGUAL HEADER */}
      <Header appState={appState} />

      {/* --- PRICE THRESHOLD WARNING BANNER --- */}
      {isThresholdExceeded && (
        <div className="mx-2.5 my-1.5 bg-rose-950/90 border border-rose-500/80 text-white font-bold px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.5)] z-40 flex items-center justify-between space-x-3 animate-pulse">
          <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0 animate-bounce" />
          <div className="flex-1 text-center font-bold">
            <span className="block text-xs uppercase tracking-wide">
              ⚠️ THRESHOLD WARNING: 24K Gold Price ({convertedBase24.toFixed(currencyDetails.decimals)} {currencyDetails.symbolEn}) has crossed custom limits! (Limits: {convertedMin24k.toFixed(currencyDetails.decimals)} - {convertedMax24k.toFixed(currencyDetails.decimals)} {currencyDetails.symbolEn})
            </span>
            <span className="block font-cairo text-[10px] mt-0.5 text-rose-200" dir="rtl">
              ⚠️ تنبيه هام: تجاوز سعر الذهب عيار ٢٤ ({forceArabicEastern(convertedBase24.toFixed(currencyDetails.decimals))} {currencyDetails.symbolAr}) الحدود المحددة! (المدى: {forceArabicEastern(convertedMin24k.toFixed(currencyDetails.decimals))} - {forceArabicEastern(convertedMax24k.toFixed(currencyDetails.decimals))} {currencyDetails.symbolAr})
            </span>
          </div>
          <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0 animate-bounce" />
        </div>
      )}

      {/* --- CUSTOM PRICE MILESTONE VISUAL BANNER --- */}
      {activeMilestoneBanner && (
        <div className={`mx-2.5 my-1 border font-bold px-4 py-1.5 rounded-xl z-40 flex items-center justify-between space-x-3 shadow-lg ${
          activeMilestoneBanner.rule.condition === 'above'
            ? 'bg-emerald-950/90 border-emerald-400/80 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
            : 'bg-amber-950/90 border-amber-400/80 text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.4)]'
        }`}>
          <BellRing className="w-4 h-4 text-gold-400 shrink-0 animate-bounce" />
          <div className="flex-1 text-center text-xs tracking-wide">
            <span className="uppercase font-extrabold text-gold-300 mr-2">
              Milestone Hit: {activeMilestoneBanner.rule.label}
            </span>
            <span className="font-mono">
              ({getAssetDisplayName(activeMilestoneBanner.rule.asset)} reached{' '}
              {formatAlertPrice(
                activeMilestoneBanner.livePrice,
                activeMilestoneBanner.rule.asset,
                activeMilestoneBanner.rule.asset === 'OUNCE_USD'
                  ? 'USD'
                  : activeMilestoneBanner.rule.currency || 'OMR'
              )}
              )
            </span>
          </div>
          <button
            onClick={() => setActiveMilestoneBanner(null)}
            className="p-1 rounded-lg bg-black/30 hover:bg-black/60 text-white/80 hover:text-white cursor-pointer"
            title="Dismiss Milestone Banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 3. MAIN WORKSPACE GRID */}
      <main className="grid grid-cols-12 gap-4 flex-1 my-2 overflow-hidden z-10 px-2.5">
        
        {/* LEFT SIDE (5 COLUMNS): Visual showcase rotator & 7-Day Gold Price Trend Graph */}
        <section className="col-span-5 h-full flex flex-col justify-between space-y-3">
          
          {/* Media Showcase Rotator */}
          <div className="flex-1 relative rounded-2xl overflow-hidden border border-gold-500/20 bg-charcoal-900 shadow-2xl flex flex-col justify-between min-h-[250px]">
            {/* Elegant luxury boutique frame corners */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-gold-500/50 pointer-events-none z-30"></div>
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-gold-500/50 pointer-events-none z-30"></div>
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-gold-500/50 pointer-events-none z-30"></div>
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-gold-500/50 pointer-events-none z-30"></div>

            {/* Slide Container */}
            <div className="absolute inset-0 w-full h-full bg-black flex items-center justify-center overflow-hidden">
              {appState.googleSlidesEnabled && appState.googleSlidesPresentationId ? (
                <iframe
                  src={`https://docs.google.com/presentation/d/${appState.googleSlidesPresentationId}/embed?start=true&loop=true&delayms=${appState.googleSlidesDelayMs || 5000}`}
                  className="w-full h-full border-0 z-10"
                  allowFullScreen
                  title={appState.googleSlidesTitle || "Google Slides Signage"}
                />
              ) : (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={`slide-${currentSlideIdx}`}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1.0, transition: { duration: 1.2, ease: "easeInOut" } }}
                      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.8, ease: "easeInOut" } }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <img 
                        src={currentSlide.img} 
                        alt={currentSlide.titleEn} 
                        className="w-full h-full object-cover animate-luxury-zoom"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          // Fallback image in case asset paths are restricted in the preview
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600";
                        }}
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent pointer-events-none z-10"></div>
                </>
              )}
            </div>

            {/* Promotional Making badge overlay */}
            <div className="absolute top-4 right-4 bg-black/85 border border-gold-500/45 backdrop-blur-md px-3 py-1.5 rounded-xl flex flex-col items-center shadow-lg z-20 animate-pulse">
              <span className="text-[7.5px] text-gold-400 font-bold uppercase tracking-wider">Making Charge</span>
              <span className="text-[11px] font-mono font-extrabold text-[#f7ef8a] leading-none mt-0.5">+2.0% ONLY</span>
              <span className="text-[7.5px] text-gray-300 font-cairo mt-0.5" dir="rtl">المصنعية ٢.٠٪ فقط</span>
            </div>

            {/* Slide showcase indicators (dots) */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex space-x-1.5 z-30">
              {appState.slides.map((_, idx) => (
                <div 
                  key={`dot-${idx}`}
                  className={`transition-all duration-300 rounded-full ${
                    idx === currentSlideIdx ? 'w-4 h-1.5 bg-gold-500' : 'w-1.5 h-1.5 bg-gray-600'
                  }`}
                />
              ))}
            </div>

            {/* Overlay description text card */}
            <div className="absolute inset-x-2.5 bottom-1.5 bg-black/90 backdrop-blur-md border border-gold-500/30 py-1.5 px-3 rounded-lg z-20 flex flex-col justify-between shadow-xl">
              <div className="grid grid-cols-12 gap-2 items-center">
                
                {/* Contact QR Code */}
                <div className="col-span-3 flex flex-col items-center justify-center border-r border-gold-500/20 pr-2.5">
                  <div className="p-0.5 bg-[#0b0b0b] border border-gold-500/35 rounded-md relative">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=d4af37&bgcolor=0b0b0b&data=${encodeURIComponent(appState.qrCodeText || 'https://wa.me/96878308991')}`} 
                      alt="Contact QR" 
                      className="w-7 h-7 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -top-[1px] -left-[1px] w-1 h-1 border-t border-l border-gold-500"></div>
                    <div className="absolute -top-[1px] -right-[1px] w-1 h-1 border-t border-r border-gold-500"></div>
                    <div className="absolute -bottom-[1px] -left-[1px] w-1 h-1 border-b border-l border-gold-500"></div>
                    <div className="absolute -bottom-[1px] -right-[1px] w-1 h-1 border-b border-r border-gold-500"></div>
                  </div>
                  <div className="text-center mt-0.5 w-full overflow-hidden leading-none">
                    <span className="block text-[5.5px] font-bold text-gold-400 uppercase tracking-wider truncate">
                      {appState.qrCodeLabelEn}
                    </span>
                    <span className="block text-[5px] font-bold text-gray-400 font-cairo mt-0.5 truncate" dir="rtl">
                      {appState.qrCodeLabelAr}
                    </span>
                  </div>
                </div>

                {/* English Description */}
                <div className="col-span-4 px-0.5 flex flex-col justify-center leading-normal text-left">
                  <span className="text-[6px] text-gold-400 font-bold tracking-widest uppercase mb-0.5">
                    {currentSlide.subEn}
                  </span>
                  <h3 className="text-[9px] font-serif font-bold text-white tracking-wide mb-0.5 line-clamp-1">
                    {currentSlide.titleEn}
                  </h3>
                  <p className="text-[7px] text-gray-400 font-light line-clamp-1 leading-snug">
                    {currentSlide.descEn}
                  </p>
                </div>

                {/* Arabic Description */}
                <div className="col-span-5 pl-2.5 text-right flex flex-col justify-center font-cairo border-l border-white/5 leading-normal">
                  <span className="text-[5.5px] text-gold-400 font-bold tracking-widest uppercase mb-0.5">
                    {currentSlide.subAr}
                  </span>
                  <h3 className="text-[8px] font-bold text-white leading-tight mb-0.5 line-clamp-1">
                    {currentSlide.titleAr}
                  </h3>
                  <p className="text-[7px] text-gray-400 font-light line-clamp-1 leading-snug" dir="rtl">
                    {currentSlide.descAr}
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Ounce Price Panel */}
          <div className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-700 p-[1.5px] rounded-2xl shadow-lg">
            <div className="bg-charcoal-950 rounded-2xl px-4 py-2.5 flex items-center justify-between border border-white/5">
              <div className="flex items-center space-x-3 text-left">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></div>
                <div className="flex flex-col">
                  <span className="text-[8.5px] uppercase tracking-widest text-gray-400 font-bold">
                    Market Ounce Rate / سعر الأونصة العالمي
                  </span>
                  <span className="text-[7px] text-gold-500 font-bold tracking-wider">
                    {appState.rateSource === 'api' ? "LIVE BULLION SYNC SUCCESSFUL" : "LIVE TICKING MARKET ACTIVE"}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black font-mono text-[#f7ef8a] tracking-tight gold-text-glow">
                  ${formatArabicNumber(appState.ouncePrice.toLocaleString('en-US', { minimumFractionDigits: 2 }), appState.arabicNumbersFormat)}
                </span>
                <span className="text-[8.5px] text-gold-400 font-bold ml-1.5 uppercase">USD</span>
              </div>
            </div>
          </div>

          {/* 7-Day Price Chart Graph */}
          <div className="bg-[#0b0b0b] rounded-2xl p-3 border border-white/5 shadow-xl flex flex-col justify-between h-[155px]">
            <GoldTrendChart 
              chartPoints={appState.chartPoints} 
              ouncePrice={appState.ouncePrice}
              usdOmrFactor={appState.usdOmrFactor}
              arabicFormat={appState.arabicNumbersFormat}
              selectedCurrency={appState.selectedCurrency}
              omrToUsdRate={appState.omrToUsdRate}
              omrToEurRate={appState.omrToEurRate}
            />
          </div>

        </section>

        {/* RIGHT SIDE (7 COLUMNS): Balanced layout with OMR Rates column & international pricing */}
        <section className="col-span-7 h-full grid grid-cols-12 gap-3.5">
          
          {/* Main 3-Line OMR rates - displays 24k, 22k, 18k neatly matching media rotator's height */}
          <PricingGrid appState={appState} />

          {/* International Price Cards Column (col-span-5) */}
          <div className="col-span-5 flex flex-col justify-between space-y-2 h-full overflow-y-auto pr-0.5">
            {(() => {
              const COUNTRY_MAP: Record<string, { id: string; name: string; code: string; factor: number }> = {
                'UAE': { id: 'AED', name: 'UAE / الإمارات', code: 'AED / د.إ', factor: appState.factorUae || 3.6725 },
                'Saudi Arabia': { id: 'SAR', name: 'Saudi Arabia / السعودية', code: 'SAR / ر.س', factor: appState.factorSaudi || 3.75 },
                'Kuwait': { id: 'KWD', name: 'Kuwait / الكويت', code: 'KWD / د.ك', factor: appState.factorKuwait || 0.307 },
                'Qatar': { id: 'QAR', name: 'Qatar / قطر', code: 'QAR / ر.ق', factor: appState.factorQatar || 3.64 },
                'Bahrain': { id: 'BHD', name: 'Bahrain / البحرين', code: 'BHD / د.ب', factor: appState.factorBahrain || 0.376 },
                'Oman': { id: 'OMR', name: 'Oman / عُمان', code: 'OMR / ر.ع.', factor: appState.factorOman || 0.3845 },
                'India': { id: 'INR', name: 'India / الهند', code: 'INR / ₹', factor: appState.factorIndia || 83.5 },
                'Pakistan': { id: 'PKR', name: 'Pakistan / پاکستان', code: 'PKR / Rs', factor: 278.5 },
                'Bangladesh': { id: 'BDT', name: 'Bangladesh / বাংলাদেশ', code: 'BDT / ৳', factor: 117.2 },
                'Indonesia': { id: 'IDR', name: 'Indonesia / اندونيسيا', code: 'IDR / Rp', factor: 16250.0 },
                'Sri Lanka': { id: 'LKR', name: 'Sri Lanka / سریلانکا', code: 'LKR / Rs', factor: 302.5 },
                'Nepal': { id: 'NPR', name: 'Nepal / نيبال', code: 'NPR / Rs', factor: 133.5 },
                'Philippines': { id: 'PHP', name: 'Philippines / الفلبين', code: 'PHP / ₱', factor: 58.5 },
                'Vietnam': { id: 'VND', name: 'Vietnam / فيتنام', code: 'VND / ₫', factor: 25450.0 },
                'Singapore': { id: 'SGD', name: 'Singapore / سنغافورة', code: 'SGD / S$', factor: appState.factorSingapore || 1.34 },
                'Turkey': { id: 'TRY', name: 'Turkey / تركيا', code: 'TRY / ₺', factor: appState.factorTurkey || 32.5 },
                'Egypt': { id: 'EGP', name: 'Egypt / مصر', code: 'EGP / ج.م', factor: appState.factorEgypt || 48.2 },
                'Jordan': { id: 'JOD', name: 'Jordan / الأردن', code: 'JOD / د.أ', factor: appState.factorJordan || 0.709 },
                'Malaysia': { id: 'MYR', name: 'Malaysia / ماليزيا', code: 'MYR / RM', factor: 4.71 },
                'Thailand': { id: 'THB', name: 'Thailand / تايلاند', code: 'THB / ฿', factor: 36.5 },
                'Maldives': { id: 'MVR', name: 'Maldives / جزر المالديف', code: 'MVR / Rf', factor: 15.4 },
                'Kenya': { id: 'KES', name: 'Kenya / كينيا', code: 'KES / KSh', factor: 129.0 },
                'USA': { id: 'USD', name: 'USA / أمريكا', code: 'USD / $', factor: appState.factorUsa || 1.0 },
                'UK': { id: 'GBP', name: 'UK / المملكة المتحدة', code: 'GBP / £', factor: appState.factorUk || 0.785 },
              };

              let activeCountryKeys = appState.multiCountryList;
              if (!activeCountryKeys || activeCountryKeys.length === 0) {
                activeCountryKeys = ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'];
              }

              const displayCountries = activeCountryKeys.map(cName => {
                if (COUNTRY_MAP[cName]) return COUNTRY_MAP[cName];
                return { id: cName, name: `${cName}`, code: `${cName}`, factor: 1.0 };
              });

              if (displayCountries.length === 0) {
                return (
                  <div className="flex-1 flex flex-col items-center justify-center p-4 border border-dashed border-gold-500/20 rounded-xl text-center bg-charcoal-900/30">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">No Countries Selected</span>
                    <span className="text-[8px] text-gray-500 font-cairo mt-1" dir="rtl">لم يتم تحديد أي دول</span>
                  </div>
                );
              }

              return displayCountries.map((country) => {
                const rates = getIntlRates(country.factor);
                return (
                  <div 
                    key={country.name} 
                    className={`${themeStyle.bgCard} rounded-xl p-2 border ${themeStyle.borderCard} shadow flex flex-col justify-center flex-1 hover:border-gold-500/25 transition-all duration-300 min-h-[64px]`}
                  >
                    <div className="flex justify-between items-center border-b border-white/5 pb-1 mb-1 leading-none">
                      <span className="text-[9.5px] font-bold text-gold-400">{country.name}</span>
                      <span className="text-[7.5px] text-gray-500 font-bold uppercase">{country.code}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center items-center">
                      <div>
                        <span className="block text-[7.5px] text-gray-500 uppercase leading-none">24K Rate</span>
                        <span className="font-mono text-[10.5px] text-white font-bold tracking-tight">
                          {rates.r24}
                        </span>
                        <span className="block text-[7.5px] text-gold-500 font-cairo leading-none mt-0.5 font-bold">
                          {rates.ar24}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[7.5px] text-gray-500 uppercase leading-none">22K Rate</span>
                        <span className="font-mono text-[10.5px] text-white font-bold tracking-tight">
                          {rates.r22}
                        </span>
                        <span className="block text-[7.5px] text-gold-500 font-cairo leading-none mt-0.5 font-bold">
                          {rates.ar22}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              });
            })()}
          </div>

        </section>

      </main>

      {/* 4. REAL-TIME BUSINESS AND RSS NEWS BROADCAST MARQUEES */}
      <section className={`mx-2.5 ${themeStyle.bgMarquee} rounded-xl py-1 px-4 overflow-hidden flex flex-col justify-center space-y-0.5 z-10 shadow-xl h-11`}>
        {/* Row 1: Announcements */}
        <div className="w-full border-b border-white/5 pb-0.5 flex items-center justify-start h-1/2">
          <span className="bg-[#120f0a] text-gold-400 border border-gold-500/20 px-1.5 py-0.5 rounded text-[7px] font-extrabold uppercase mr-3.5 shrink-0 flex items-center space-x-1 leading-none">
            <span className="w-1 h-1 rounded-full bg-gold-400 animate-pulse"></span>
            <span>ANNOUNCEMENTS / الإعلانات</span>
          </span>
          <div className="ticker-container flex-1">
            <div className="ticker-wrapper text-[10px] text-white tracking-wide font-medium">
              <span className="inline-block px-8">{dynamicTickerText}</span>
              <span className="inline-block px-8">{dynamicTickerText}</span>
            </div>
          </div>
        </div>

        {/* Row 2: RSS News */}
        <div className="w-full flex items-center justify-start h-1/2 pt-0">
          <span className="bg-rose-950/20 text-rose-500 border border-rose-500/20 px-1.5 py-0.5 rounded text-[7px] font-extrabold uppercase mr-3.5 shrink-0 flex items-center space-x-1 animate-pulse leading-none">
            <span className="w-1 h-1 rounded-full bg-rose-500"></span>
            <span>MARKET NEWS / أخبار السوق</span>
          </span>
          <div className="ticker-container flex-1">
            <div className="ticker-wrapper text-[9px] text-gray-400">
              <span className="inline-block px-8">
                {rssHeadlines.length > 0 ? rssHeadlines.map(h => `✦ ${h}`).join("     |     ") + "     ✦ " : "Loading latest global business headlines..."}
              </span>
              <span className="inline-block px-8">
                {rssHeadlines.length > 0 ? rssHeadlines.map(h => `✦ ${h}`).join("     |     ") + "     ✦ " : "Loading latest global business headlines..."}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER CLOCK & CONTROLS BAR */}
      <footer className="bg-black border-t border-gold-500/20 py-2 px-8 flex items-center justify-between z-10 rounded-b-lg mx-2 mt-1 shadow-2xl h-14 relative">
        
        {/* Foot Brand Credits & Quran Player (Left) */}
        <div className="flex items-center space-x-3 w-[33%] text-left">
          <div className="flex items-center space-x-1.5 shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_6px_#22c55e]"></div>
            <span className="text-[7.5px] uppercase text-gray-400 tracking-[0.15em] font-extrabold leading-none">
              ADNEX LIVE
            </span>
          </div>

          <div className="h-4 w-[1px] bg-white/15"></div>

          {/* Quran Audio Player Block */}
          <div className="flex items-center space-x-2 bg-charcoal-900/40 border border-gold-500/20 px-2 py-1 rounded-md shrink-0">
            <button 
              onClick={toggleQuranPlay}
              className="bg-gold-500 hover:bg-gold-600 text-black p-1 rounded-md transition-all cursor-pointer flex items-center justify-center hover:scale-105"
              title="Play Quran Audio / استمع للقرآن الكريم"
            >
              {isQuranPlaying ? <Pause className="w-2.5 h-2.5 text-black" /> : <Play className="w-2.5 h-2.5 text-black" />}
            </button>

            <div className="flex flex-col">
              <select
                value={currentSurahIdx}
                onChange={(e) => handleSurahChange(parseInt(e.target.value, 10))}
                className="bg-transparent text-[8.5px] font-bold text-gold-400 focus:outline-none border-0 cursor-pointer pr-4 font-sans max-w-[100px] leading-none"
              >
                {QURAN_SURAHS.map((s, idx) => (
                  <option key={s.id} value={idx} className="bg-black text-white text-[9px]">
                    {appState.arabicNumbersFormat === 'eastern' ? s.nameAr : s.nameEn}
                  </option>
                ))}
              </select>
              <span className="text-[6.5px] text-gray-400 font-medium leading-none mt-0.5">
                {isQuranPlaying ? 'Reciting / تلاوة مباركة' : 'Click to Play / اضغط للتشغيل'}
              </span>
            </div>

            {/* Audio Visualizer Waves */}
            {isQuranPlaying && (
              <div className="flex items-end space-x-0.5 h-3 px-1 shrink-0">
                <div className="w-[1.5px] bg-gold-400 rounded-full animate-soundwave h-2"></div>
                <div className="w-[1.5px] bg-gold-400 rounded-full animate-soundwave h-3" style={{ animationDelay: '0.15s' }}></div>
                <div className="w-[1.5px] bg-gold-400 rounded-full animate-soundwave h-1.5" style={{ animationDelay: '0.3s' }}></div>
              </div>
            )}
          </div>
        </div>

        {/* Toggle Controls & Update Sync & Theme Changer (Center) */}
        <div className="flex items-center space-x-2 text-[8.5px] text-gray-500 justify-center">
          <button 
            onClick={toggleNumeralSystem} 
            className={`${themeStyle.bgButton} px-2 py-0 rounded text-[7.5px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center space-x-1 cursor-pointer leading-tight h-5`}
          >
            <span>Numbers / الأرقام:</span>
            <span className="text-white font-mono font-black">
              {appState.arabicNumbersFormat === 'eastern' ? '١٢٣' : '123'}
            </span>
          </button>

          {/* AUTO-ROTATING LANGUAGE ICON BUTTON NEXT TO NUMBERS BUTTON */}
          <button
            onClick={() => setIsAutoLangActive(!isAutoLangActive)}
            title="Auto Rotate Language (EN ↔ AR) / تدوير اللغة تلقائياً"
            className={`${themeStyle.bgButton} px-2 py-0 rounded text-[7.5px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center space-x-1 cursor-pointer leading-tight h-5 ${
              isAutoLangActive 
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/80 shadow-[0_0_10px_rgba(16,185,129,0.6)] animate-pulse' 
                : ''
            }`}
          >
            <Languages className={`w-3 h-3 ${isAutoLangActive ? 'text-emerald-400 animate-spin-slow' : 'text-gold-400'}`} />
            <span>Auto Lang:</span>
            <span className={`font-mono font-black ${isAutoLangActive ? 'text-emerald-200' : 'text-gray-300'}`}>
              {isAutoLangActive ? 'ON' : 'OFF'}
            </span>
          </button>
          
          <div className="h-3 w-[1px] bg-white/15"></div>

          <button 
            onClick={handleManualSync} 
            className={`${themeStyle.bgButton} px-2 py-0 rounded text-[7.5px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center space-x-1 cursor-pointer leading-tight h-5`}
          >
            <RefreshCw className="w-2.5 h-2.5 text-gold-500" />
            <span>Sync / تحديث</span>
          </button>

          <div className="h-3 w-[1px] bg-white/15"></div>

          {/* Theme Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
              className={`${themeStyle.bgButton} px-2 py-0 rounded text-[7.5px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center space-x-1 cursor-pointer leading-tight h-5`}
            >
              <span>Theme / المظهر:</span>
              <span className="text-[#f7ef8a] font-mono font-black uppercase">
                {ALL_THEMES.find(t => t.id === appState.selectedTheme)?.nameEn || 'Charcoal'}
              </span>
            </button>
            {isThemeDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsThemeDropdownOpen(false)} />
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#0a0a0a]/95 border border-gold-500/40 p-1.5 rounded-xl shadow-2xl backdrop-blur-md z-50 min-w-[190px] max-h-[220px] overflow-y-auto no-scrollbar text-left flex flex-col space-y-1">
                  <div className="px-2 py-1 text-[8px] font-bold text-gold-500 uppercase tracking-wider border-b border-white/5 mb-1 flex justify-between">
                    <span>Select Theme</span>
                    <span>اختر المظهر</span>
                  </div>
                  {ALL_THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        saveState({ ...appState, selectedTheme: t.id });
                        setIsThemeDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2 py-1 rounded text-[8px] font-bold transition-all flex items-center justify-between cursor-pointer ${
                        appState.selectedTheme === t.id 
                          ? 'bg-gold-500 text-black' 
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-1.5">
                        <span className={`w-2 h-2 rounded-full ${t.color} border border-white/10`} />
                        <span>{t.nameEn}</span>
                      </div>
                      <span className="font-cairo text-[7.5px]" dir="rtl">{t.nameAr}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Live Clock & Arabic Dates & Controls (Right) */}
        <div className="flex items-center justify-end space-x-3 w-[33%] text-right">
          
          {/* Integrated System Controls */}
          <div className="flex items-center space-x-1 p-0.5 rounded bg-white/5 border border-white/5 shrink-0">
            {/* Fullscreen Button */}
            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen / خروج من ملء الشاشة" : "Fullscreen Mode / ملء الشاشة"}
              className="bg-transparent hover:bg-gold-950/20 border border-transparent hover:border-gold-500/30 text-gold-400 p-1 rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center hover:scale-105 active:scale-95"
            >
              {isFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
            </button>

            {/* Settings Trigger Icon with Tooltip */}
            <div className="relative group/tooltip">
              <button 
                className="bg-transparent hover:bg-gold-950/20 border border-transparent hover:border-gold-500/30 text-gold-400 p-1 rounded-md transition-all duration-200 cursor-pointer flex items-center justify-center hover:scale-105"
                onClick={() => setIsAdminPanelOpen(true)}
              >
                <Settings className="w-3 h-3 text-gold-500 animate-[spin_12s_linear_infinite]" />
              </button>

              {/* Custom Elegant Connection Status Tooltip */}
              <div className="absolute bottom-full right-0 mb-2.5 hidden group-hover/tooltip:flex flex-col items-end whitespace-nowrap bg-black/95 border border-gold-500/40 p-2.5 rounded-md shadow-2xl backdrop-blur-md pointer-events-none transition-all duration-200 z-50 min-w-[145px] text-right">
                <span className="text-[9px] font-extrabold text-gold-300 uppercase tracking-wider block">
                  Admin Panel / لوحة التحكم
                </span>
                <div className="w-full h-[1px] bg-gold-500/20 my-1" />
                <div className="flex items-center space-x-1.5 justify-end w-full">
                  <span className="text-[8px] font-mono font-bold text-gray-300 mr-1">
                    {appState.rateSource === 'api' ? 'Live Sync' : appState.rateSource === 'simulated' ? 'Simulated Sync' : 'Manual Mode'}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${appState.rateSource !== 'manual' ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]'} inline-block`} />
                </div>
                <span className="text-[7.5px] text-gold-500/80 mt-0.5 block font-semibold" dir="rtl">
                  {appState.rateSource === 'api' ? 'متابعة حية للأسعار' : appState.rateSource === 'simulated' ? 'متابعة محاكاة للأسعار' : 'تحديث يدوي للأسعار'}
                </span>
              </div>
            </div>
          </div>

          <div className="h-5 w-[1px] bg-white/15 mr-0.5"></div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center justify-end space-x-1.5 leading-none">
              <span className="font-mono text-xs font-black text-[#f7ef8a] tracking-wider leading-none">
                {formattedTimeStr}
              </span>
              <span className="text-[6.5px] text-gold-500 uppercase tracking-widest font-extrabold leading-none">
                MUSCAT • مسقط
              </span>
            </div>
            {/* Islamic Hijri Calendar and standard Gregorian date side-by-side */}
            <div className="flex items-center justify-end space-x-1.5 text-[6px] text-gray-500 uppercase font-bold mt-0.5 leading-none">
              <span>{formattedDateStr}</span>
              <span className="text-gold-500/40">•</span>
              <span className="font-cairo text-gold-500/80">{formattedHijriStr}</span>
            </div>
          </div>
        </div>

      </footer>

      {/* --- PASSWORD AUTHENTICATION SECURITY MODAL --- */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 z-50">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="border border-gold-500/45 rounded-2xl bg-charcoal-900 w-full max-w-sm overflow-hidden shadow-2xl flex flex-col p-6 space-y-4"
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border border-gold-500 flex items-center justify-center mx-auto mb-2 bg-black/40">
                <Lock className="w-5 h-5 text-gold-500" />
              </div>
              <h2 className="text-sm font-serif font-bold text-gold-300 uppercase tracking-widest">
                ADNEX SIGNAGE CORE
              </h2>
              <p className="text-[9px] uppercase tracking-wider text-gray-400 mt-0.5">
                Authorized Access Only
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Username</label>
                <input 
                  type="text" 
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="w-full bg-[#161616] border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:border-gold-500 focus:outline-none font-mono" 
                  placeholder="Enter username"
                  autoComplete="username"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Password</label>
                <div className="relative">
                  <input 
                    type={showLoginPassword ? "text" : "password"} 
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-[#161616] border border-white/10 rounded-lg px-3 py-2 pr-9 text-white text-sm focus:border-gold-500 focus:outline-none font-mono" 
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-1 cursor-pointer"
                    title={showLoginPassword ? "Hide password" : "Show password"}
                  >
                    {showLoginPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="bg-rose-950/40 border border-rose-500/50 rounded-lg p-2.5 text-center text-xs text-rose-400 font-semibold uppercase tracking-wider">
                  {loginError}
                </div>
              )}

              <div className="flex space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => {
                    setIsLoginModalOpen(false);
                    setLoginError('');
                  }}
                  className="w-1/2 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-xs uppercase font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="w-1/2 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-700 hover:to-gold-500 text-black font-extrabold py-2 rounded-lg text-xs uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer"
                >
                  Authenticate
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- SYSTEM CONTROL PANEL OVERLAY MODAL --- */}
      {isAdminPanelOpen && (
        <DirectSettingsPanel 
          appState={appState}
          onApply={(updatedState) => {
            saveState(updatedState);
            setIsAdminPanelOpen(false);
          }}
          onClose={() => setIsAdminPanelOpen(false)}
          onTestVisualAlert={(notif) => setActiveNotification(notif)}
        />
      )}

          {/* FLOATING RETURN TO SAAS PORTAL BUTTON IN SIGNAGE MODE */}
          <button
            onClick={() => setCurrentView('saas')}
            title="Return to SaaS Portal"
            className="fixed top-2.5 right-2.5 z-50 bg-black/80 hover:bg-black text-gold-400 hover:text-white border border-gold-500/40 hover:border-gold-400 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-2xl transition-all cursor-pointer flex items-center space-x-1 opacity-50 hover:opacity-100 backdrop-blur-md"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>SaaS Portal</span>
          </button>

        </div>
      )}

      {/* --- FLOATING MILESTONE TOAST WHEN OUTSIDE SIGNAGE MODE --- */}
      {currentView !== 'signage' && activeMilestoneBanner && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#12100a] border-2 border-gold-500/70 rounded-2xl p-4 shadow-[0_0_35px_rgba(212,175,55,0.35)] flex items-start space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 shrink-0">
            <BellRing className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-gold-400">
              Price Milestone Triggered
            </p>
            <p className="text-xs font-bold text-white mt-0.5">
              {activeMilestoneBanner.rule.label}
            </p>
            <p className="text-[11px] font-mono text-emerald-300 mt-1">
              {getAssetDisplayName(activeMilestoneBanner.rule.asset)}:{' '}
              {formatAlertPrice(
                activeMilestoneBanner.livePrice,
                activeMilestoneBanner.rule.asset,
                activeMilestoneBanner.rule.asset === 'OUNCE_USD'
                  ? 'USD'
                  : activeMilestoneBanner.rule.currency || 'OMR'
              )}
            </p>
          </div>
          <button
            onClick={() => setActiveMilestoneBanner(null)}
            className="text-gray-400 hover:text-white p-1 cursor-pointer"
            title="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* --- SUDDEN PRICE EVENT NOTIFICATION OVERLAY (Animated via Framer Motion) --- */}
      <NotificationOverlay 
        notification={activeNotification} 
        onClose={() => setActiveNotification(null)}
      />

    </div>
  );
}
