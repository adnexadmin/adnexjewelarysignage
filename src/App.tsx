import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Settings,
  RefreshCw,
  AlertTriangle,
  ChevronLeft,
  Lock,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Eye,
  EyeOff,
  Languages,
  BellRing,
  X,
  Radio,
  BookOpen,
  CloudSun,
  Palette,
} from 'lucide-react';

import { AppState, PriceAlertRule, SignageThemeId, Slide } from './types';
import { DEFAULT_STATE, formatArabicNumber } from './data/defaultState';
import { Header } from './components/Header';
import { PricingGrid } from './components/PricingGrid';
import { GoldTrendChart } from './components/GoldTrendChart';
import { SaaSHeader } from './components/SaaSHeader';
import { SaaSLandingPage } from './components/SaaSLandingPage';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';
import { DirectSettingsPanel } from './components/DirectSettingsPanel';
import { SplashScreen } from './components/SplashScreen';
import {
  evaluatePriceAlerts,
  formatAlertPrice,
  getAssetDisplayName,
  playAlertChime,
  sendBrowserPushNotification,
} from './lib/priceAlerts';
import promo1Img from './assets/images/luxury_jewellery_promo_1783718847781.jpg';

interface ThemeVisualStyle {
  bgOuter: string;
  bgCard: string;
  bgMarquee: string;
  bgButton: string;
  borderCard: string;
  isLight?: boolean;
}

const THEME_STYLES: Record<string, ThemeVisualStyle> = {
  'royal-emerald': {
    bgOuter: 'bg-gradient-to-br from-[#042920] via-[#06382C] to-[#021913]',
    bgCard: 'bg-[#03211A]/94 signage-7d-card',
    bgMarquee: 'bg-[#021A14]/96 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'sapphire-gold': {
    bgOuter: 'bg-gradient-to-br from-[#2A050B] via-[#1E0408] to-[#120205]',
    bgCard: 'bg-[#1D0409]/94 signage-7d-card',
    bgMarquee: 'bg-[#140306]/96 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'dark-obsidian': {
    bgOuter: 'bg-gradient-to-br from-[#09090B] via-[#121012] to-[#050507]',
    bgCard: 'bg-[#121114]/95 signage-7d-card',
    bgMarquee: 'bg-[#0C0B0E]/96 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'ivory-luxury': {
    bgOuter: 'bg-[#F7F5F0] text-[#2B060C]',
    bgCard: 'bg-[#FFFDF8] signage-7d-light-card',
    bgMarquee: 'bg-[#ECE7DC] signage-7d-light-card text-[#2B060C]',
    bgButton: 'bg-[#FFFDF8] hover:bg-[#ECE7DC] text-[#2B060C] shadow-md',
    borderCard: '',
    isLight: true,
  },
  'velvet-burgundy': {
    bgOuter: 'bg-gradient-to-br from-[#2A050B] via-[#1E0408] to-[#120205]',
    bgCard: 'bg-[#1D0409]/94 signage-7d-card',
    bgMarquee: 'bg-[#140306]/96 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'classic-bullion': {
    bgOuter: 'bg-gradient-to-br from-[#161005] via-[#211808] to-[#0f0b03]',
    bgCard: 'bg-[#1d1507]/92 signage-7d-card',
    bgMarquee: 'bg-[#181106]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'modern-minimalist': {
    bgOuter: 'bg-[#0e1116]',
    bgCard: 'bg-[#151a22]/95 signage-7d-card',
    bgMarquee: 'bg-[#12161c]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-slate-100',
    borderCard: '',
  },
  'rose-gold-luxury': {
    bgOuter: 'bg-gradient-to-br from-[#1a0b10] via-[#2d121b] to-[#14080c]',
    bgCard: 'bg-[#291019]/92 signage-7d-card',
    bgMarquee: 'bg-[#210d14]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-rose-100',
    borderCard: '',
  },
  'charcoal-gold': {
    bgOuter: 'bg-[#0B0E11]',
    bgCard: 'bg-[#12161c]/95 signage-7d-card',
    bgMarquee: 'bg-[#0d1117]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'emerald-gold': {
    bgOuter: 'bg-gradient-to-br from-[#021918] via-[#042F2E] to-[#021211]',
    bgCard: 'bg-[#032423]/92 signage-7d-card',
    bgMarquee: 'bg-[#021d1c]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'crimson-gold': {
    bgOuter: 'bg-gradient-to-br from-[#1b0409] via-[#2f0811] to-[#140307]',
    bgCard: 'bg-[#28070f]/92 signage-7d-card',
    bgMarquee: 'bg-[#21050c]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
  'obsidian-gold': {
    bgOuter: 'bg-[#0B0E11]',
    bgCard: 'bg-[#12161c]/95 signage-7d-card',
    bgMarquee: 'bg-[#0d1117]/95 signage-7d-card',
    bgButton: 'pill-7d-extruded text-[#DFC8A6]',
    borderCard: '',
  },
};

const QURAN_SURAHS = [
  { id: '055', nameEn: 'Surah Ar-Rahman', nameAr: 'سورة الرحمن', url: 'https://server8.mp3quran.net/afs/055.mp3' },
  { id: '001', nameEn: 'Surah Al-Fatiha', nameAr: 'سورة الفاتحة', url: 'https://server8.mp3quran.net/afs/001.mp3' },
  { id: '018', nameEn: 'Surah Al-Kahf', nameAr: 'سورة الكهف', url: 'https://server8.mp3quran.net/afs/018.mp3' },
  { id: '036', nameEn: 'Surah Yaseen', nameAr: 'سورة يس', url: 'https://server8.mp3quran.net/afs/036.mp3' },
  { id: '067', nameEn: 'Surah Al-Mulk', nameAr: 'سورة الملك', url: 'https://server8.mp3quran.net/afs/067.mp3' },
];

const RADIO_STREAMS = [
  { id: 'quran-fm', nameEn: 'Holy Quran FM', nameAr: 'إذاعة القرآن الكريم', url: 'https://n0a.radiojar.com/8s5u5tpdtwzuv' },
  { id: 'muscat-fm', nameEn: 'Muscat Ambient FM', nameAr: 'إذاعة مسقط', url: 'https://stream.zeno.fm/0r0xa792kwzuv' },
];

const ALL_THEMES: Array<{ id: SignageThemeId; nameEn: string; nameAr: string; color: string }> = [
  { id: 'velvet-burgundy', nameEn: 'Imperial Maroon', nameAr: 'العنابي الإمبراطوري', color: 'bg-[#2A050B]' },
  { id: 'royal-emerald', nameEn: 'Velvet Emerald', nameAr: 'الزمرد المخملي', color: 'bg-[#042920]' },
  { id: 'dark-obsidian', nameEn: 'Obsidian Noir', nameAr: 'الأوبسيديان الأسود', color: 'bg-[#09090B]' },
  { id: 'classic-bullion', nameEn: 'Champagne Gold', nameAr: 'الذهب الشمباني', color: 'bg-[#2a200d]' },
  { id: 'ivory-luxury', nameEn: 'Silk Alabaster', nameAr: 'الحرير الدافئ', color: 'bg-[#F7F5F0]' },
  { id: 'rose-gold-luxury', nameEn: 'Rose Gold', nameAr: 'ذهب وردي', color: 'bg-rose-900' },
];

const COUNTRY_COORDS: Record<string, { lat: number; lon: number; cityEn: string; cityAr: string }> = {
  Oman: { lat: 23.588, lon: 58.3829, cityEn: 'MUSCAT', cityAr: 'مسقط' },
  UAE: { lat: 25.2048, lon: 55.2708, cityEn: 'DUBAI', cityAr: 'دبي' },
  'Saudi Arabia': { lat: 24.7136, lon: 46.6753, cityEn: 'RIYADH', cityAr: 'الرياض' },
  Kuwait: { lat: 29.3759, lon: 47.9774, cityEn: 'KUWAIT', cityAr: 'الكويت' },
  Qatar: { lat: 25.2854, lon: 51.531, cityEn: 'DOHA', cityAr: 'الدوحة' },
  Bahrain: { lat: 26.2285, lon: 50.586, cityEn: 'MANAMA', cityAr: 'المنامة' },
  India: { lat: 19.076, lon: 72.8777, cityEn: 'MUMBAI', cityAr: 'مومباي' },
  'United States': { lat: 40.7128, lon: -74.006, cityEn: 'NEW YORK', cityAr: 'نيويورك' },
  'United Kingdom': { lat: 51.5072, lon: -0.1276, cityEn: 'LONDON', cityAr: 'لندن' },
};

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => {
    const stored = localStorage.getItem('adnex_signage_v2_state');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const existingSlides: Slide[] = Array.isArray(parsed.slides) ? parsed.slides : [];
        const hasCustomMedia = existingSlides.some(
          (s) => Boolean(s?.img?.startsWith('data:')) || Boolean(s?.videoUrl)
        );
        const shouldUpgradeSlides =
          !hasCustomMedia && existingSlides.length < DEFAULT_STATE.slides.length;
        return {
          ...DEFAULT_STATE,
          ...parsed,
          slides: shouldUpgradeSlides ? DEFAULT_STATE.slides : existingSlides.length > 0 ? existingSlides : DEFAULT_STATE.slides,
        };
      } catch {
        return DEFAULT_STATE;
      }
    }
    return DEFAULT_STATE;
  });

  // Enforce Dark Velvet Obsidian & Espresso editorial root class
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Audio Quran & Radio State
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioMode, setAudioMode] = useState<'quran' | 'radio'>(appState.audioMode || 'quran');
  const [currentSurahIdx, setCurrentSurahIdx] = useState(0);
  const [currentRadioIdx, setCurrentRadioIdx] = useState(0);
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);

  const playStreamUrl = (url: string) => {
    if (!audioRef.current) {
      audioRef.current = new Audio(url);
      audioRef.current.loop = true;
      audioRef.current.addEventListener('ended', () => setIsAudioPlaying(false));
    } else {
      audioRef.current.src = url;
    }
    audioRef.current
      .play()
      .then(() => setIsAudioPlaying(true))
      .catch(() => setIsAudioPlaying(false));
  };

  const toggleAudioPlay = () => {
    const url =
      audioMode === 'quran'
        ? QURAN_SURAHS[currentSurahIdx].url
        : RADIO_STREAMS[currentRadioIdx].url;
    if (isAudioPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    } else {
      playStreamUrl(url);
    }
  };

  const handleAudioSourceSwitch = (mode: 'quran' | 'radio') => {
    setAudioMode(mode);
    const url =
      mode === 'quran'
        ? QURAN_SURAHS[currentSurahIdx].url
        : RADIO_STREAMS[currentRadioIdx].url;
    if (isAudioPlaying) {
      playStreamUrl(url);
    }
  };

  const handleSurahChange = (idx: number) => {
    setCurrentSurahIdx(idx);
    playStreamUrl(QURAN_SURAHS[idx].url);
  };

  const handleRadioChange = (idx: number) => {
    setCurrentRadioIdx(idx);
    playStreamUrl(RADIO_STREAMS[idx].url);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // SaaS Navigation & Country/Lang States
  const [currentView, setCurrentView] = useState<'saas' | 'admin' | 'signage'>('saas');
  const [selectedCountry, setSelectedCountry] = useState<string>('Oman');
  const [selectedLang, setSelectedLang] = useState<string>('en');
  const [isSuperAdminLoggedIn, setIsSuperAdminLoggedIn] = useState<boolean>(false);
  const [isPortalOpen, setIsPortalOpen] = useState<boolean>(false);
  const [portalInitialTab, setPortalInitialTab] = useState<'login' | 'register'>('login');

  // Signage Bilingual Auto-Loop Mode ('en' | 'ar' | 'auto') -> 5s loop
  const [signageLangMode, setSignageLangMode] = useState<'en' | 'ar' | 'auto'>(
    appState.signageLangMode || 'auto'
  );
  const [displayLang, setDisplayLang] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    if (signageLangMode !== 'auto') {
      setDisplayLang(signageLangMode);
      return;
    }
    const interval = setInterval(() => {
      setDisplayLang((prev) => (prev === 'en' ? 'ar' : 'en'));
      setAppState((prev) => ({
        ...prev,
        arabicNumbersFormat: prev.arabicNumbersFormat === 'eastern' ? 'western' : 'eastern',
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, [signageLangMode]);

  const cycleSignageLangMode = () => {
    const next: 'en' | 'ar' | 'auto' =
      signageLangMode === 'en' ? 'ar' : signageLangMode === 'ar' ? 'auto' : 'en';
    setSignageLangMode(next);
    if (next === 'en') {
      setDisplayLang('en');
      saveState({ ...appState, signageLangMode: next, arabicNumbersFormat: 'western' });
    } else if (next === 'ar') {
      setDisplayLang('ar');
      saveState({ ...appState, signageLangMode: next, arabicNumbersFormat: 'eastern' });
    } else {
      saveState({ ...appState, signageLangMode: next });
    }
  };

  // Weather State (Open-Meteo live fetch)
  const [weatherInfo, setWeatherInfo] = useState<{ tempC: number; label: string }>({
    tempC: 31,
    label: 'Clear',
  });

  useEffect(() => {
    const coords = COUNTRY_COORDS[selectedCountry] || COUNTRY_COORDS.Oman;
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,weather_code`
        );
        if (res.ok) {
          const data = await res.json();
          const temp = Math.round(data?.current?.temperature_2m ?? 31);
          const code = Number(data?.current?.weather_code ?? 0);
          const label =
            code === 0
              ? 'Clear'
              : code <= 3
                ? 'Partly Cloudy'
                : code >= 61
                  ? 'Rain'
                  : 'Warm';
          setWeatherInfo({ tempC: temp, label });
        }
      } catch {
        // Keep graceful default weather
      }
    };
    fetchWeather();
    const timer = setInterval(fetchWeather, 1200000);
    return () => clearInterval(timer);
  }, [selectedCountry]);

  useEffect(() => {
    if (currentView === 'signage') {
      document.body.classList.add('signage-active');
    } else {
      document.body.classList.remove('signage-active');
    }
  }, [currentView]);

  // Auth & Panel modals
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSuperAdminPassword, setShowSuperAdminPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const slideDragStartXRef = useRef<number | null>(null);
  const [activeMilestoneBanner, setActiveMilestoneBanner] = useState<{
    rule: PriceAlertRule;
    livePrice: number;
    timestamp: number;
  } | null>(null);
  const [rssHeadlines, setRssHeadlines] = useState<string[]>([]);
  const lastApiFetchRef = useRef<number>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Error toggling fullscreen:', err);
    }
  };

  const saveState = (newState: AppState) => {
    setAppState(newState);
    localStorage.setItem('adnex_signage_v2_state', JSON.stringify(newState));
  };

  // Price Milestone Alerts Engine
  useEffect(() => {
    if (!appState.priceAlerts || appState.priceAlerts.length === 0) return;

    const now = Date.now();
    const { triggered, updatedAlerts, newLogs } = evaluatePriceAlerts(appState, now);
    if (triggered.length === 0) return;

    setAppState((prev) => {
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

      if (rule.playSound) playAlertChime(rule.condition);

      if (rule.notifyMode === 'visual' || rule.notifyMode === 'both') {
        setActiveMilestoneBanner({ rule, livePrice, timestamp: now });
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

  useEffect(() => {
    const clockTimer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    if (appState.slides.length === 0) return;
    const slideTimer = setInterval(() => {
      setCurrentSlideIdx((prev) => (prev + 1) % appState.slides.length);
    }, 7000);
    return () => clearInterval(slideTimer);
  }, [appState.slides.length]);

  const fetchRealtimeGoldOunceUSD = async (): Promise<number | null> => {
    try {
      const res = await fetch('https://api.coinbase.com/v2/prices/XAU-USD/spot');
      if (res.ok) {
        const data = await res.json();
        const val = parseFloat(data?.data?.amount);
        if (!isNaN(val) && val > 1000) return val;
      }
    } catch {}
    try {
      const res = await fetch(
        'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.json'
      );
      if (res.ok) {
        const data = await res.json();
        const val = parseFloat(data?.xau?.usd);
        if (!isNaN(val) && val > 1000) return val;
      }
    } catch {}
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/XAU');
      if (res.ok) {
        const data = await res.json();
        if (data?.rates?.USD) {
          const val = 1 / parseFloat(data.rates.USD);
          if (!isNaN(val) && val > 1000) return val;
        }
      }
    } catch {}
    return null;
  };

  useEffect(() => {
    const syncGold = async () => {
      if (appState.rateSource === 'manual') return;
      const now = Date.now();
      const livePriceUSD = await fetchRealtimeGoldOunceUSD();
      if (livePriceUSD !== null) {
        lastApiFetchRef.current = now;
        const finalPrice =
          appState.rateSource === 'simulated'
            ? livePriceUSD * (1 + (Math.random() - 0.5) * 0.0004)
            : livePriceUSD;
        updateRatesWithNewPrice(finalPrice, now);
      } else {
        simulateMarketFluctuation();
      }
    };
    syncGold();
    const goldTimer = setInterval(syncGold, 15000);
    return () => clearInterval(goldTimer);
  }, [appState.rateSource, appState.usdOmrFactor]);

  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        if (res.ok) {
          const data = await res.json();
          if (data?.result === 'success' && data.rates) {
            const omrRate = data.rates.OMR || 0.3845;
            setAppState((prev) => ({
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
              omrToEurRate: data.rates.EUR
                ? (1 / omrRate) * data.rates.EUR
                : prev.omrToEurRate || 2.4215,
            }));
          }
        }
      } catch {}
    };
    fetchExchangeRates();
    const ratesTimer = setInterval(fetchExchangeRates, 600000);
    return () => clearInterval(ratesTimer);
  }, []);

  useEffect(() => {
    const fetchHeadlines = async () => {
      const fallbackHeadlines = [
        'Global Gold Spot Sustains Momentum Across GCC & London Trading Desks',
        'Muscat Bullion Market Reports Strong Retail Demand for 22K Heritage Suites',
        'Omani Rial Stability Supports Transparent Daily Showroom Pricing',
        'Central Bank Gold Reserves Continue Multi-Quarter Accumulation',
        'Modern Jewellery House Muttrah Souq Welcomes Bespoke Bridal Collections',
      ];
      try {
        const proxiedUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
          appState.rssFeedUrl
        )}`;
        const res = await fetch(proxiedUrl);
        const data = await res.json();
        if (data?.contents) {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(data.contents, 'text/xml');
          const items = xmlDoc.getElementsByTagName('item');
          const headlines: string[] = [];
          for (let i = 0; i < Math.min(items.length, 10); i++) {
            const title = items[i].getElementsByTagName('title')[0]?.textContent;
            if (title) headlines.push(title.trim());
          }
          if (headlines.length > 0) {
            setRssHeadlines(headlines);
            return;
          }
        }
        setRssHeadlines(fallbackHeadlines);
      } catch {
        setRssHeadlines(fallbackHeadlines);
      }
    };
    fetchHeadlines();
    const rssTimer = setInterval(fetchHeadlines, 300000);
    return () => clearInterval(rssTimer);
  }, [appState.rssFeedUrl]);

  const dynamicTickerText = useMemo(() => {
    const shopName = appState.brandTitleEn || 'MODERN JEWELLERY HOUSE L.L.C.';
    const currSymbol = appState.selectedCurrency || 'OMR';
    const mcPct = (appState.makingChargePercent ?? 2) / 100;
    const final24 = (appState.base24 * (1 + mcPct)).toFixed(3);
    const final22 = (appState.base22 * (1 + mcPct)).toFixed(3);
    const final21 = (appState.base21 * (1 + mcPct)).toFixed(3);
    const final18 = (appState.base18 * (1 + mcPct)).toFixed(3);

    return [
      `✦ ${shopName.toUpperCase()} (${selectedCountry.toUpperCase()})`,
      `✦ LIVE RATES: 24K = ${final24} ${currSymbol} | 22K = ${final22} ${currSymbol} | 21K = ${final21} ${currSymbol} | 18K = ${final18} ${currSymbol} | SPOT = $${appState.ouncePrice.toLocaleString()} USD`,
      appState.tickerText ? `✦ ${appState.tickerText}` : '',
    ]
      .filter(Boolean)
      .join('   ');
  }, [appState, selectedCountry]);

  const updateRatesWithNewPrice = (newOunceUSD: number, lastSyncedTimestamp?: number) => {
    setAppState((prev) => {
      const base24Gram = (newOunceUSD / 31.1034768) * prev.usdOmrFactor;
      const round3 = (n: number) => parseFloat(n.toFixed(3));
      const updatedPoints = [...prev.chartPoints];
      updatedPoints[updatedPoints.length - 1] = round3(base24Gram);

      const nextState: AppState = {
        ...prev,
        ouncePrice: parseFloat(newOunceUSD.toFixed(2)),
        base24: round3(base24Gram),
        base22: round3(base24Gram * (22 / 24)),
        base21: round3(base24Gram * (21 / 24)),
        base18: round3(base24Gram * (18 / 24)),
        chartPoints: updatedPoints,
        ...(lastSyncedTimestamp !== undefined ? { lastSynced: lastSyncedTimestamp } : {}),
      };
      localStorage.setItem('adnex_signage_v2_state', JSON.stringify(nextState));
      return nextState;
    });
  };

  const simulateMarketFluctuation = () => {
    const pct = (Math.random() - 0.5) * 0.0008;
    updateRatesWithNewPrice(appState.ouncePrice * (1 + pct));
  };

  const handleManualSync = async () => {
    lastApiFetchRef.current = 0;
    const livePriceUSD = await fetchRealtimeGoldOunceUSD();
    const now = Date.now();
    if (livePriceUSD !== null) {
      updateRatesWithNewPrice(livePriceUSD, now);
    } else {
      simulateMarketFluctuation();
    }
  };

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

  const formattedTimeStr = useMemo(() => {
    let hours = currentTime.getHours();
    const mins = String(currentTime.getMinutes()).padStart(2, '0');
    const secs = String(currentTime.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return formatArabicNumber(
      `${String(hours).padStart(2, '0')}:${mins}:${secs} ${ampm}`,
      appState.arabicNumbersFormat
    );
  }, [currentTime, appState.arabicNumbersFormat]);

  const formattedDateStr = useMemo(() => {
    const daysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${daysEn[currentTime.getDay()]}, ${currentTime.getDate()} ${monthsEn[currentTime.getMonth()]} ${currentTime.getFullYear()}`;
  }, [currentTime]);

  const formattedHijriStr = useMemo(() => {
    try {
      const numStyle = appState.arabicNumbersFormat === 'western' ? 'latn' : 'arab';
      return new Intl.DateTimeFormat('ar-OM', {
        calendar: 'islamic-umalqura',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        numberingSystem: numStyle,
      }).format(currentTime);
    } catch {
      return 'سوق مطرح • مسقط';
    }
  }, [currentTime, appState.arabicNumbersFormat]);

  const getIntlRates = (factor: number, decimals = 2) => {
    const gramUsd = appState.ouncePrice / 31.1034768;
    const rate24 = gramUsd * factor;
    const rate22 = rate24 * (22 / 24);
    return {
      r24: formatArabicNumber(rate24.toFixed(decimals), appState.arabicNumbersFormat),
      r22: formatArabicNumber(rate22.toFixed(decimals), appState.arabicNumbersFormat),
    };
  };

  const currentSlide = appState.slides[currentSlideIdx] || appState.slides[0];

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
    if (currency === 'USD') return { symbolEn: 'USD', symbolAr: 'دولار', decimals: 2 };
    if (currency === 'EUR') return { symbolEn: 'EUR', symbolAr: 'يورو', decimals: 2 };
    return { symbolEn: 'OMR', symbolAr: 'ر.ع.', decimals: 3 };
  }, [appState.selectedCurrency]);

  const themeStyle = THEME_STYLES[appState.selectedTheme || 'royal-emerald'] || THEME_STYLES['royal-emerald'];
  const isLightSignage = Boolean(themeStyle.isLight);
  const cityMeta = COUNTRY_COORDS[selectedCountry] || COUNTRY_COORDS.Oman;

  return (
    <div className="min-h-screen bg-[#0A0808] text-[#F5F3EF] transition-colors duration-300 flex flex-col font-sans selection:bg-[#C8AD88] selection:text-[#140D0B] overflow-x-hidden">
      {/* LUXURY WEB-APP SPLASH SCREEN (FIRST-LOAD & PWA LAUNCH) */}
      {showSplash && (
        <SplashScreen
          isAr={selectedLang === 'ar'}
          onComplete={() => setShowSplash(false)}
        />
      )}

      {/* GLOBAL SAAS HEADER */}
      <SaaSHeader
        selectedCountry={selectedCountry}
        onCountryChange={(c) => setSelectedCountry(c)}
        selectedLang={selectedLang}
        onLangChange={(l) => setSelectedLang(l)}
        currentView={currentView}
        onNavigateView={(v) => setCurrentView(v)}
        onOpenPortal={() => {
          setPortalInitialTab('login');
          setIsPortalOpen(true);
        }}
      />

      {/* PHASE 1: SAAS LANDING PAGE */}
      {currentView === 'saas' && (
        <SaaSLandingPage
          appState={appState}
          selectedCountry={selectedCountry}
          onCountryChange={(c) => setSelectedCountry(c)}
          selectedLang={selectedLang}
          isPortalOpen={isPortalOpen}
          portalInitialTab={portalInitialTab}
          onOpenPortal={(tab = 'login') => {
            setPortalInitialTab(tab);
            setIsPortalOpen(true);
          }}
          onClosePortal={() => setIsPortalOpen(false)}
          onLoginSuccess={(role, _uname, userAcc) => {
            if (role === 'superadmin') {
              setIsSuperAdminLoggedIn(true);
              setCurrentView('admin');
            } else {
              if (userAcc?.companyName) {
                const updatedState: AppState = {
                  ...appState,
                  brandTitleEn: userAcc.companyName,
                  initialShopNameEn: userAcc.companyName,
                  shopNameLocked: userAcc.shopNameLocked ?? false,
                  shopNameEditCount: userAcc.shopNameEditCount ?? 0,
                };
                saveState(updatedState);
                localStorage.setItem('adnex_current_user_id', userAcc.id);
              }
              setCurrentView('signage');
            }
          }}
          onLaunchLiveSignage={(themeOverride) => {
            if (themeOverride) {
              saveState({ ...appState, selectedTheme: themeOverride });
            }
            setCurrentView('signage');
          }}
          onSelectTemplateTheme={(theme) => {
            saveState({ ...appState, selectedTheme: theme });
          }}
        />
      )}

      {/* PHASE 2: SUPER ADMIN DASHBOARD */}
      {currentView === 'admin' &&
        (isSuperAdminLoggedIn ? (
          <SuperAdminDashboard
            onLogout={() => {
              setIsSuperAdminLoggedIn(false);
              setCurrentView('saas');
            }}
            onLaunchSignage={() => setCurrentView('signage')}
          />
        ) : (
          <div className="min-h-[85vh] flex items-center justify-center p-6 bg-[#0A0808] text-[#F5F3EF] transition-colors duration-300">
            <div className="surface-7d-espresso rounded-3xl p-8 max-w-md w-full text-center space-y-5">
              <div className="w-14 h-14 surface-7d-maroon-glass rounded-2xl flex items-center justify-center mx-auto text-[#C8AD88]">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-editorial-serif font-semibold text-[#C8AD88] uppercase tracking-widest">
                Super Admin Login
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (loginUsername.trim().toLowerCase() === 'admin adnex' && loginPassword === 'adnex123') {
                    setIsSuperAdminLoggedIn(true);
                    setLoginError('');
                  } else {
                    setLoginError('Invalid credentials. Use admin adnex / adnex123');
                  }
                }}
                className="space-y-4 text-left pt-2"
              >
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#C8AD88] mb-1.5 tracking-wider">
                    Username
                  </label>
                  <input
                    type="text"
                    placeholder="admin adnex"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="w-full surface-7d-well rounded-2xl px-4 py-3 text-xs text-[#F5F3EF] placeholder:text-[#B5A99E]/50 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#C8AD88] mb-1.5 tracking-wider">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showSuperAdminPassword ? 'text' : 'password'}
                      placeholder="adnex123"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full surface-7d-well rounded-2xl px-4 py-3 pr-10 text-xs text-[#F5F3EF] placeholder:text-[#B5A99E]/50 focus:outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowSuperAdminPassword(!showSuperAdminPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B5A99E] hover:text-[#F5F3EF] p-1 cursor-pointer"
                    >
                      {showSuperAdminPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <p className="text-rose-300 text-xs font-semibold text-center bg-rose-950/60 p-3 rounded-xl">
                    {loginError}
                  </p>
                )}
                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setCurrentView('saas')}
                    className="w-1/3 surface-7d-well hover:bg-[#1C1310] text-[#F5F3EF] font-bold py-3 rounded-full text-xs uppercase cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 btn-champagne-bronze font-extrabold py-3 rounded-full text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Super Admin Sign In
                  </button>
                </div>
              </form>
            </div>
          </div>
        ))}

      {/* PHASE 3: LIVE DIGITAL SIGNAGE DISPLAY (BORDERLESS 7D RESPONSIVE MOBILE + 100VH TV VIEW) */}
      {currentView === 'signage' && (
        <div
          className={`signage-no-outlines signage-fixed-container font-sans min-h-screen lg:h-screen w-full lg:w-screen lg:max-h-screen flex flex-col justify-between p-0 fixed inset-0 z-40 ${themeStyle.bgOuter} ${
            isLightSignage ? 'text-[#2B060C]' : 'text-[#F5F3EF]'
          } select-none overflow-y-auto overflow-x-hidden lg:overflow-hidden`}
        >
          {/* HEADER: BILINGUAL IDENTITY + BESPOKE ADNEX EMBLEM + MAKING CHARGE */}
          <Header appState={appState} displayLang={displayLang} isLightTheme={isLightSignage} />

          {/* WARNING / MILESTONE BANNERS (BORDERLESS 7D) */}
          {isThresholdExceeded && (
            <div className="mx-2.5 mt-1.5 bg-rose-950/92 text-white font-bold px-4 py-1.5 rounded-xl z-40 flex items-center justify-between gap-3 shadow-[0_12px_28px_rgba(0,0,0,0.65)] animate-pulse">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span className="text-xs truncate">
                THRESHOLD WARNING: 24K Gold ({convertedBase24.toFixed(currencyDetails.decimals)}{' '}
                {currencyDetails.symbolEn}) crossed range ({convertedMin24k.toFixed(currencyDetails.decimals)} –{' '}
                {convertedMax24k.toFixed(currencyDetails.decimals)})
              </span>
              <span className="font-cairo text-[10px] text-rose-200 hidden sm:inline" dir="rtl">
                تجاوز السعر الحد المسموح
              </span>
            </div>
          )}

          {activeMilestoneBanner && (
            <div className="mx-2.5 mt-1.5 bg-emerald-950/95 text-emerald-100 font-bold px-4 py-1.5 rounded-xl z-40 flex items-center justify-between gap-3 shadow-[0_12px_28px_rgba(0,0,0,0.65)]">
              <BellRing className="w-4 h-4 text-[#DFC8A6] shrink-0 animate-bounce" />
              <span className="text-xs truncate">
                Milestone Hit: {activeMilestoneBanner.rule.label} —{' '}
                {getAssetDisplayName(activeMilestoneBanner.rule.asset)}{' '}
                {formatAlertPrice(
                  activeMilestoneBanner.livePrice,
                  activeMilestoneBanner.rule.asset,
                  activeMilestoneBanner.rule.asset === 'OUNCE_USD'
                    ? 'USD'
                    : activeMilestoneBanner.rule.currency || 'OMR'
                )}
              </span>
              <button
                onClick={() => setActiveMilestoneBanner(null)}
                className="p-1 rounded-lg bg-black/30 hover:bg-black/60 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* MAIN WORKSPACE: MOBILE STACKS CLEANLY (1 COL) | DESKTOP/TV SPLIT-SCREEN (5 + 7 COLS) */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1 my-2 lg:my-1.5 lg:overflow-hidden z-10 px-2.5 min-h-0">
            {/* LEFT SHOWCASE COLUMN: Media Carousel + QR + Spot Ounce + Trend */}
            <section className="lg:col-span-5 lg:h-full flex flex-col justify-between gap-2.5 min-h-0 min-w-0">
              {/* Media Carousel Card (Horizontal Swiping + Touch/Drag Support, Zero Borders) */}
              <div
                className="flex-1 min-h-[240px] sm:min-h-[290px] lg:min-h-0 relative rounded-2xl overflow-hidden bg-black signage-7d-card flex flex-col justify-between select-none cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  slideDragStartXRef.current = e.clientX;
                }}
                onPointerUp={(e) => {
                  if (slideDragStartXRef.current === null || appState.slides.length === 0) return;
                  const dx = e.clientX - slideDragStartXRef.current;
                  slideDragStartXRef.current = null;
                  if (Math.abs(dx) < 35) return;
                  setCurrentSlideIdx((prev) =>
                    (prev + (dx < 0 ? 1 : -1) + appState.slides.length) % appState.slides.length
                  );
                }}
              >
                <div className="absolute inset-0 w-full h-full bg-black overflow-hidden">
                  {appState.googleSlidesEnabled && appState.googleSlidesPresentationId ? (
                    <iframe
                      src={`https://docs.google.com/presentation/d/${appState.googleSlidesPresentationId}/embed?start=true&loop=true&delayms=${appState.googleSlidesDelayMs || 5000}`}
                      className="w-full h-full z-10"
                      allowFullScreen
                      title={appState.googleSlidesTitle || 'Google Slides Signage'}
                    />
                  ) : (
                    <>
                      <div
                        className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          transform: `translateX(-${currentSlideIdx * 100}%)`,
                        }}
                      >
                        {appState.slides.map((slide, idx) => (
                          <div
                            key={slide.code || `slide-${idx}`}
                            className="w-full h-full shrink-0 relative overflow-hidden"
                          >
                            {slide?.mediaType === 'video' && slide?.videoUrl ? (
                              <video
                                src={slide.videoUrl}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <img
                                src={slide?.img || promo1Img}
                                alt={slide?.titleEn || 'Luxury Jewellery'}
                                draggable={false}
                                className="w-full h-full object-cover animate-luxury-zoom pointer-events-none"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = promo1Img;
                                }}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/25 pointer-events-none z-10" />
                    </>
                  )}
                </div>

                {/* Top Progress Indicator Bars */}
                <div className="absolute top-2.5 inset-x-3 flex items-center gap-1 z-30">
                  {appState.slides.map((slide, idx) => (
                    <button
                      key={slide.code || idx}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setCurrentSlideIdx(idx)}
                      className={`h-1 flex-1 rounded-full transition-all cursor-pointer ${
                        idx === currentSlideIdx
                          ? 'bg-[#C8AD88] shadow-[0_0_8px_rgba(200,173,136,0.85)]'
                          : idx < currentSlideIdx
                            ? 'bg-[#DFC8A6]/55'
                            : 'bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  ))}
                </div>

                {/* Item Code & Counter Pill */}
                {!(appState.googleSlidesEnabled && appState.googleSlidesPresentationId) && (
                  <div className="absolute top-6 left-3 z-20 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[8.5px] font-mono font-bold tracking-widest text-[#DFC8A6] shadow-md">
                    {currentSlide?.code || `#${currentSlideIdx + 1}`} · {currentSlideIdx + 1}/{appState.slides.length}
                  </div>
                )}

                {/* Bottom Overlay Card with Dynamic Store QR + Bilingual Caption (Zero Borders) */}
                <div className="absolute inset-x-2.5 bottom-2.5 bg-[#0A0808]/88 backdrop-blur-md py-2 px-3 rounded-xl z-20 flex items-center gap-3 shadow-[0_14px_30px_rgba(0,0,0,0.8)]">
                  {/* QR Code */}
                  <div className="flex flex-col items-center shrink-0 pr-1">
                    <div className="p-1 bg-[#140D0B] rounded-lg shadow-inner">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=c8ad88&bgcolor=140d0b&data=${encodeURIComponent(
                          appState.qrCodeText || 'https://wa.me/96898675132'
                        )}`}
                        alt="Store QR Code"
                        className="w-10 h-10 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-[7px] font-bold text-[#DFC8A6] uppercase tracking-wider mt-0.5 max-w-[58px] truncate">
                      {displayLang === 'ar' ? appState.qrCodeLabelAr : appState.qrCodeLabelEn}
                    </span>
                  </div>

                  {/* Bilingual Caption */}
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-3">
                    <div className="min-w-0 text-left">
                      <span className="block text-[7.5px] font-bold text-[#C8AD88] uppercase tracking-widest truncate">
                        {currentSlide?.subEn}
                      </span>
                      <h3 className="text-xs font-editorial-serif font-bold text-[#F5F3EF] truncate">
                        {currentSlide?.titleEn}
                      </h3>
                      <p className="text-[8.5px] text-[#B5A99E] line-clamp-1">{currentSlide?.descEn}</p>
                    </div>
                    <div className="hidden xl:flex flex-col items-end text-right font-cairo min-w-0 max-w-[44%]" dir="rtl">
                      <span className="text-[7.5px] font-bold text-[#C8AD88] truncate">{currentSlide?.subAr}</span>
                      <h3 className="text-xs font-bold text-[#F5F3EF] truncate">{currentSlide?.titleAr}</h3>
                      <p className="text-[8.5px] text-[#B5A99E] line-clamp-1">{currentSlide?.descAr}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Spot Ounce Bar (Borderless 7D Card + Fluid Clamp Pricing) */}
              <div
                className={`rounded-2xl px-4 py-2.5 ${themeStyle.bgCard} flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shrink-0 min-w-0`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399] shrink-0" />
                  <div className="min-w-0">
                    <span
                      className={`block text-[9.5px] font-bold uppercase tracking-widest truncate ${
                        isLightSignage ? 'text-[#4A0E17]/80' : 'text-[#F5F3EF]/85'
                      }`}
                    >
                      {displayLang === 'ar' ? 'سعر الأونصة العالمي (XAU/USD)' : 'Global Spot Bullion (XAU/USD)'}
                    </span>
                    <span className="block text-[8.5px] font-bold text-[#C8AD88]">
                      {appState.rateSource === 'api' ? 'LIVE API SYNCED' : 'LIVE TICKING ACTIVE'}
                    </span>
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums shrink-0 flex items-baseline gap-1">
                  <span
                    className={`text-[clamp(1.05rem,3.6vw,1.35rem)] font-black whitespace-nowrap ${
                      isLightSignage ? 'text-[#2B060C]' : 'bronze-metallic-text'
                    }`}
                  >
                    ${formatArabicNumber(appState.ouncePrice.toLocaleString('en-US', { minimumFractionDigits: 2 }), appState.arabicNumbersFormat)}
                  </span>
                  <span className="text-[9px] font-bold text-[#C8AD88] whitespace-nowrap">USD/OZ</span>
                </div>
              </div>

              {/* Sleek Trend Chart Card (Borderless 7D) */}
              <div
                className={`rounded-2xl p-3 ${themeStyle.bgCard} min-h-[155px] lg:h-[155px] flex flex-col shrink-0 min-w-0`}
              >
                <GoldTrendChart
                  chartPoints={appState.chartPoints}
                  ouncePrice={appState.ouncePrice}
                  usdOmrFactor={appState.usdOmrFactor}
                  arabicFormat={appState.arabicNumbersFormat}
                  selectedCurrency={appState.selectedCurrency}
                  omrToUsdRate={appState.omrToUsdRate}
                  omrToEurRate={appState.omrToEurRate}
                  isLightTheme={isLightSignage}
                />
              </div>
            </section>

            {/* RIGHT INTELLIGENCE COLUMN: Primary Gold Rates Grid + Multi-Country Live Comparison Bar */}
            <section className="lg:col-span-7 lg:h-full flex flex-col justify-between gap-2.5 min-h-0 min-w-0">
              <div className="flex-1 min-h-0 flex">
                <PricingGrid
                  appState={appState}
                  displayLang={displayLang}
                  isLightTheme={isLightSignage}
                  onSelectWeightUnit={(unit) => {
                    saveState({ ...appState, weightUnit: unit });
                  }}
                />
              </div>

              {/* Multi-Country Live Comparison Bar (Borderless 7D Sculpted Tiles) */}
              <div className={`rounded-2xl p-3 ${themeStyle.bgCard} shrink-0 min-w-0`}>
                <div className="flex items-center justify-between gap-2 mb-2 px-1">
                  <span
                    className={`text-[9.5px] font-extrabold uppercase tracking-widest truncate ${
                      isLightSignage ? 'text-[#2B060C]' : 'text-[#DFC8A6]'
                    }`}
                  >
                    {displayLang === 'ar'
                      ? 'مقارنة أسعار الذهب في الأسواق العالمية (عيار ٢٤ / ٢٢)'
                      : 'Multi-Country Live Comparison (24K / 22K per Gram)'}
                  </span>
                  <span className="text-[8.5px] font-mono opacity-70 shrink-0">LIVE FX SYNC</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(() => {
                    const COUNTRY_MAP: Record<
                      string,
                      { iso: string; flag: string; name: string; code: string; factor: number; dec: number }
                    > = {
                      UAE: { iso: 'ae', flag: '🇦🇪', name: 'UAE', code: 'AED', factor: appState.factorUae || 3.6725, dec: 2 },
                      'Saudi Arabia': { iso: 'sa', flag: '🇸🇦', name: 'Saudi Arabia', code: 'SAR', factor: appState.factorSaudi || 3.75, dec: 2 },
                      Kuwait: { iso: 'kw', flag: '🇰🇼', name: 'Kuwait', code: 'KWD', factor: appState.factorKuwait || 0.307, dec: 3 },
                      USA: { iso: 'us', flag: '🇺🇸', name: 'USA', code: 'USD', factor: appState.factorUsa || 1.0, dec: 2 },
                      Qatar: { iso: 'qa', flag: '🇶🇦', name: 'Qatar', code: 'QAR', factor: appState.factorQatar || 3.64, dec: 2 },
                      Bahrain: { iso: 'bh', flag: '🇧🇭', name: 'Bahrain', code: 'BHD', factor: appState.factorBahrain || 0.376, dec: 3 },
                      Oman: { iso: 'om', flag: '🇴🇲', name: 'Oman', code: 'OMR', factor: appState.factorOman || 0.3845, dec: 3 },
                      India: { iso: 'in', flag: '🇮🇳', name: 'India', code: 'INR', factor: appState.factorIndia || 83.5, dec: 0 },
                      Singapore: { iso: 'sg', flag: '🇸🇬', name: 'Singapore', code: 'SGD', factor: appState.factorSingapore || 1.34, dec: 2 },
                      Turkey: { iso: 'tr', flag: '🇹🇷', name: 'Turkey', code: 'TRY', factor: appState.factorTurkey || 32.5, dec: 2 },
                      Egypt: { iso: 'eg', flag: '🇪🇬', name: 'Egypt', code: 'EGP', factor: appState.factorEgypt || 48.2, dec: 2 },
                      Jordan: { iso: 'jo', flag: '🇯🇴', name: 'Jordan', code: 'JOD', factor: appState.factorJordan || 0.709, dec: 3 },
                      UK: { iso: 'gb', flag: '🇬🇧', name: 'UK', code: 'GBP', factor: appState.factorUk || 0.785, dec: 2 },
                    };

                    const list =
                      appState.multiCountryList && appState.multiCountryList.length > 0
                        ? appState.multiCountryList.slice(0, 4)
                        : ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'];

                    return list.map((cName) => {
                      const c = COUNTRY_MAP[cName] || {
                        iso: 'om',
                        flag: '🌍',
                        name: cName,
                        code: cName.slice(0, 3).toUpperCase(),
                        factor: 1,
                        dec: 2,
                      };
                      const rates = getIntlRates(c.factor, c.dec);
                      return (
                        <div
                          key={cName}
                          className={`rounded-xl p-2.5 flex flex-col justify-between min-w-0 ${
                            isLightSignage
                              ? 'bg-[#ECE6DC] signage-7d-light-well'
                              : 'bg-[#090606] signage-7d-well'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 pb-1 mb-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <img
                                src={`https://flagcdn.com/w40/${c.iso}.png`}
                                alt={c.name}
                                className="w-4 h-3 rounded-[2px] object-cover shrink-0"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = 'none';
                                }}
                              />
                              <span className="text-[9.5px] font-bold truncate">{c.name}</span>
                            </div>
                            <span className="text-[8px] font-mono font-bold text-[#C8AD88] shrink-0">{c.code}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-1 text-center font-mono tabular-nums">
                            <div className="min-w-0">
                              <span className="block text-[7.5px] opacity-60">24K</span>
                              <span className="text-[11px] font-extrabold truncate block">{rates.r24}</span>
                            </div>
                            <div className="min-w-0">
                              <span className="block text-[7.5px] opacity-60">22K</span>
                              <span className="text-[11px] font-extrabold truncate block">{rates.r22}</span>
                            </div>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </section>
          </main>

          {/* BILINGUAL TICKER BAR (BORDERLESS 7D) */}
          <section
            className={`mx-2.5 ${themeStyle.bgMarquee} rounded-xl py-1.5 px-3 overflow-hidden flex flex-col justify-center gap-1 z-10 min-h-[44px] lg:h-11 shrink-0`}
          >
            <div className="w-full flex items-center h-1/2">
              <span className="btn-champagne-bronze px-2 py-0.5 rounded-full text-[7.5px] font-black uppercase mr-3 shrink-0">
                OFFERS / العروض
              </span>
              <div className="ticker-container flex-1">
                <div className="ticker-wrapper text-[10px] font-semibold">
                  <span className="inline-block px-8">{dynamicTickerText}</span>
                  <span className="inline-block px-8">{dynamicTickerText}</span>
                </div>
              </div>
            </div>
            <div className="w-full flex items-center h-1/2">
              <span className="bg-rose-900/50 text-rose-200 px-2 py-0.5 rounded-full text-[7px] font-extrabold uppercase mr-3 shrink-0">
                MARKET NEWS
              </span>
              <div className="ticker-container flex-1">
                <div className="ticker-wrapper text-[9px] opacity-80">
                  <span className="inline-block px-8">
                    {rssHeadlines.length > 0
                      ? rssHeadlines.map((h) => `✦ ${h}`).join('   |   ')
                      : 'Live bullion feed connected...'}
                  </span>
                  <span className="inline-block px-8">
                    {rssHeadlines.length > 0
                      ? rssHeadlines.map((h) => `✦ ${h}`).join('   |   ')
                      : 'Live bullion feed connected...'}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER CONTROL BAR (RESPONSIVE WRAPPING ON MOBILE, COMPACT SINGLE-ROW ON TV/DESKTOP) */}
          <footer
            className={`mx-2.5 mb-2 mt-1.5 px-3 sm:px-4 py-2 lg:py-1.5 rounded-2xl flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 z-20 relative h-auto lg:h-13 shrink-0 ${
              isLightSignage
                ? 'bg-[#ECE7DC] text-[#2B060C] signage-7d-light-card'
                : 'bg-[#110B0A]/96 text-[#F5F3EF] signage-7d-card'
            }`}
          >
            {/* Left: Audio Quran & Radio Player */}
            <div className="flex items-center gap-2 min-w-0 max-w-full">
              <div
                className={`flex flex-wrap sm:flex-nowrap items-center gap-1.5 px-2.5 py-1 rounded-full max-w-full ${
                  isLightSignage ? 'bg-[#F5F2EB] signage-7d-light-well' : 'bg-[#090606] signage-7d-well'
                }`}
              >
                <button
                  type="button"
                  onClick={toggleAudioPlay}
                  className="w-7 h-7 rounded-full btn-champagne-bronze flex items-center justify-center shrink-0 cursor-pointer"
                  title="Play / Pause Audio"
                >
                  {isAudioPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleAudioSourceSwitch('quran')}
                    className={`px-2 py-0.5 rounded-full text-[8.5px] font-bold flex items-center gap-1 cursor-pointer ${
                      audioMode === 'quran'
                        ? 'btn-champagne-bronze'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <BookOpen className="w-2.5 h-2.5" />
                    <span>Quran</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAudioSourceSwitch('radio')}
                    className={`px-2 py-0.5 rounded-full text-[8.5px] font-bold flex items-center gap-1 cursor-pointer ${
                      audioMode === 'radio'
                        ? 'btn-champagne-bronze'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Radio className="w-2.5 h-2.5" />
                    <span>Radio</span>
                  </button>
                </div>

                {audioMode === 'quran' ? (
                  <select
                    value={currentSurahIdx}
                    onChange={(e) => handleSurahChange(parseInt(e.target.value, 10))}
                    className="bg-transparent text-[9.5px] font-bold text-[#C8AD88] focus:outline-none cursor-pointer max-w-[115px] truncate"
                  >
                    {QURAN_SURAHS.map((s, idx) => (
                      <option key={s.id} value={idx} className="bg-[#140D0B] text-white">
                        {displayLang === 'ar' ? s.nameAr : s.nameEn}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select
                    value={currentRadioIdx}
                    onChange={(e) => handleRadioChange(parseInt(e.target.value, 10))}
                    className="bg-transparent text-[9.5px] font-bold text-[#C8AD88] focus:outline-none cursor-pointer max-w-[115px] truncate"
                  >
                    {RADIO_STREAMS.map((r, idx) => (
                      <option key={r.id} value={idx} className="bg-[#140D0B] text-white">
                        {displayLang === 'ar' ? r.nameAr : r.nameEn}
                      </option>
                    ))}
                  </select>
                )}

                {isAudioPlaying && (
                  <div className="flex items-end gap-0.5 h-3 px-1">
                    <div className="w-[2px] bg-[#C8AD88] rounded-full animate-soundwave h-2" />
                    <div className="w-[2px] bg-[#C8AD88] rounded-full animate-soundwave h-3" style={{ animationDelay: '0.15s' }} />
                    <div className="w-[2px] bg-[#C8AD88] rounded-full animate-soundwave h-1.5" style={{ animationDelay: '0.3s' }} />
                  </div>
                )}
              </div>
            </div>

            {/* Center: EN/AR/AUTO LOOP Switcher + Sync + Instant Theme Switcher */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={cycleSignageLangMode}
                title="Switch EN / AR / 5s AUTO LOOP"
                className={`${themeStyle.bgButton} px-3 py-1.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer whitespace-nowrap`}
              >
                <Languages className="w-3 h-3 text-[#C8AD88]" />
                <span>
                  {signageLangMode === 'auto'
                    ? `AUTO LOOP (${displayLang.toUpperCase()})`
                    : signageLangMode.toUpperCase()}
                </span>
              </button>

              <button
                type="button"
                onClick={handleManualSync}
                className={`${themeStyle.bgButton} px-3 py-1.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-1 cursor-pointer whitespace-nowrap`}
              >
                <RefreshCw className="w-3 h-3 text-[#C8AD88]" />
                <span>Sync</span>
              </button>

              {/* Theme Switcher Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
                  className={`${themeStyle.bgButton} px-3 py-1.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer whitespace-nowrap`}
                >
                  <Palette className="w-3 h-3 text-[#C8AD88]" />
                  <span>
                    {ALL_THEMES.find((t) => t.id === appState.selectedTheme)?.nameEn || 'Velvet Emerald'}
                  </span>
                </button>
                {isThemeDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsThemeDropdownOpen(false)} />
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 surface-7d-obsidian text-white p-2 rounded-2xl backdrop-blur-md z-50 min-w-[205px] space-y-1">
                      <div className="px-2 py-1 text-[8px] font-bold text-[#C8AD88] uppercase tracking-widest">
                        Instant Signage Themes
                      </div>
                      {ALL_THEMES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            saveState({ ...appState, selectedTheme: t.id });
                            setIsThemeDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-[10px] font-bold flex items-center justify-between cursor-pointer ${
                            appState.selectedTheme === t.id
                              ? 'btn-champagne-bronze'
                              : 'text-slate-200 hover:bg-white/10'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${t.color}`} />
                            <span>{t.nameEn}</span>
                          </span>
                          <span className="font-cairo text-[9px]" dir="rtl">
                            {t.nameAr}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Live Clock, Hijri/Gregorian Dates, Live Weather + Settings Gear + Portal */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-2 w-full lg:w-auto">
              {/* Weather Pill */}
              <div
                className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                  isLightSignage ? 'bg-[#F5F2EB] signage-7d-light-well' : 'bg-[#090606] signage-7d-well'
                }`}
              >
                <CloudSun className="w-3.5 h-3.5 text-[#C8AD88]" />
                <span>{weatherInfo.tempC}°C</span>
                <span className="opacity-65 text-[8.5px] uppercase">{weatherInfo.label}</span>
              </div>

              {/* Clock + Dates */}
              <div className="flex flex-col items-start sm:items-end text-left sm:text-right leading-tight min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono tabular-nums text-xs font-black text-[#DFC8A6] whitespace-nowrap">
                    {formattedTimeStr}
                  </span>
                  <span className="text-[7.5px] font-bold uppercase tracking-widest opacity-80 whitespace-nowrap">
                    {cityMeta.cityEn} • {cityMeta.cityAr}
                  </span>
                </div>
                <div className="text-[7.5px] opacity-70 font-semibold flex items-center gap-1 truncate max-w-full">
                  <span>{formattedDateStr}</span>
                  <span>•</span>
                  <span className="font-cairo">{formattedHijriStr}</span>
                </div>
              </div>

              {/* Controls: Fullscreen + Direct Settings Gear + Return to Portal */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  title="Fullscreen"
                  className="p-2 rounded-full pill-7d-extruded text-[#DFC8A6] cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdminPanelOpen(true)}
                  title="Direct Access Settings Panel"
                  className="p-2 rounded-full pill-7d-extruded text-[#DFC8A6] cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5 animate-[spin_12s_linear_infinite]" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentView('saas')}
                  title="Return to SaaS Portal"
                  className="px-3 py-1.5 rounded-full btn-champagne-bronze text-[9px] font-extrabold uppercase flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-3 h-3" />
                  <span>Portal</span>
                </button>
              </div>
            </div>
          </footer>

          {/* LOGIN MODAL (legacy safeguard, borderless 7D) */}
          {isLoginModalOpen && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 z-50">
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="surface-7d-obsidian rounded-3xl w-full max-w-sm p-6 space-y-4 text-white"
              >
                <h2 className="text-sm font-editorial-serif font-bold text-[#DFC8A6] uppercase tracking-widest text-center">
                  ADNEX SIGNAGE CORE
                </h2>
                <form onSubmit={handleLoginSubmit} className="space-y-3">
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="Username"
                    className="w-full surface-7d-well rounded-xl px-3 py-2 text-sm text-white"
                    required
                  />
                  <div className="relative">
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full surface-7d-well rounded-xl px-3 py-2 pr-9 text-sm text-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showLoginPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {loginError && <p className="text-xs text-rose-400">{loginError}</p>}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsLoginModalOpen(false)}
                      className="w-1/2 py-2 rounded-full pill-7d-extruded text-xs font-bold uppercase cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-2 rounded-full btn-champagne-bronze text-xs font-extrabold uppercase cursor-pointer"
                    >
                      Authenticate
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}

          {/* DIRECT ACCESS SETTINGS PANEL */}
          {isAdminPanelOpen && (
            <DirectSettingsPanel
              appState={appState}
              onApply={(updatedState) => {
                saveState(updatedState);
                setIsAdminPanelOpen(false);
              }}
              onClose={() => setIsAdminPanelOpen(false)}
            />
          )}
        </div>
      )}

      {/* FLOATING MILESTONE TOAST WHEN OUTSIDE SIGNAGE MODE (BORDERLESS 7D) */}
      {currentView !== 'signage' && activeMilestoneBanner && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm surface-7d-espresso rounded-2xl p-4 flex items-start gap-3 text-white">
          <div className="w-9 h-9 rounded-xl surface-7d-well flex items-center justify-center text-[#DFC8A6] shrink-0">
            <BellRing className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#C8AD88]">
              Price Milestone Triggered
            </p>
            <p className="text-xs font-bold text-white mt-0.5">{activeMilestoneBanner.rule.label}</p>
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
            className="text-slate-400 hover:text-white p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
