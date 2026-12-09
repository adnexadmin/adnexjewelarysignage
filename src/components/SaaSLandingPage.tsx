import React, { useState, useEffect, useRef } from 'react';
import {
  Tv,
  CheckCircle2,
  Send,
  PhoneCall,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  UserPlus,
  Lock,
  Sparkles,
  ExternalLink,
  Instagram,
  Mail,
  Check,
  Play,
  Pause,
  Maximize2,
  Eye,
  EyeOff,
  Coins,
  TrendingUp,
  Languages,
  Radio,
  MapPin,
  X,
  Globe,
  Monitor,
  Smartphone,
  Star,
} from 'lucide-react';
import { UserAccount, HelplineQuery, AppState, SignageThemeId, Slide } from '../types';
import { COUNTRIES } from './SaaSHeader';
import { DEFAULT_STATE } from '../data/defaultState';
import { AgencyDigitalSuite, ActiveFxInfo } from './AgencyDigitalSuite';
import { SilverAndHorologySuite } from './SilverAndHorologySuite';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';
import ladyEditorialVelvetGoldImg from '../assets/images/lady_editorial_velvet_gold_1796809778892.jpg';
import heroGlamorousGoldModelImg from '../assets/images/hero_glamorous_gold_diamond_model_1796805425405.jpg';
import heroDiamondBanglesMaroonImg from '../assets/images/hero_model_diamond_bangles_maroon_1796804431435.jpg';
import emeraldModelNecklaceImg from '../assets/images/emerald_model_necklace_pose_1796805427437.jpg';
import parallaxEspressoAtelierImg from '../assets/images/parallax_espresso_atelier_model_1796803089403.jpg';
import parallaxBanglesMacroImg from '../assets/images/parallax_bangles_necklace_macro_1796803089421.jpg';
import promo1Img from '../assets/images/luxury_jewellery_promo_1783718847781.jpg';

interface SaaSLandingPageProps {
  appState: AppState;
  selectedCountry: string;
  onCountryChange?: (country: string) => void;
  selectedLang?: string;
  isPortalOpen: boolean;
  onOpenPortal: (initialTab?: 'login' | 'register') => void;
  onClosePortal: () => void;
  portalInitialTab?: 'login' | 'register';
  onLoginSuccess: (role: 'superadmin' | 'user', username: string, userAccount?: UserAccount) => void;
  onLaunchLiveSignage: (themeOverride?: SignageThemeId) => void;
  onSelectTemplateTheme?: (theme: SignageThemeId) => void;
}

const HERO_MODEL_SLIDES = [
  {
    id: 'hero-lady-velvet-1',
    img: ladyEditorialVelvetGoldImg,
    captionEn: 'Look I · Velvet Maroon Couture · 22K Gold Collar & Stacked Bangles',
    captionAr: 'الإطلالة ١ · أناقة المخمل العنابي · عقد الذهب ٢٢ قيراط والأساور',
  },
  {
    id: 'hero-lady-glamour-2',
    img: heroGlamorousGoldModelImg,
    captionEn: 'Look II · Haute Joaillerie Gold & Diamond Chandelier Suite',
    captionAr: 'الإطلالة ٢ · طقم الذهب والألماس الفاخر للمجوهرات الراقية',
  },
  {
    id: 'hero-lady-bangles-3',
    img: heroDiamondBanglesMaroonImg,
    captionEn: 'Look III · Layered 22K Emerald & Heritage Gold Bangle Edit',
    captionAr: 'الإطلالة ٣ · عقود الزمرد المتدرجة وأساور الذهب التراثية ٢٢ قيراط',
  },
  {
    id: 'hero-lady-emerald-4',
    img: emeraldModelNecklaceImg,
    captionEn: 'Look IV · Royal Velvet Emerald · Tiered Zambian Emerald & 22K Gold',
    captionAr: 'الإطلالة ٤ · الزمرد الملكي · عقد الزمرد والذهب عيار ٢٢',
  },
];

const COUNTRY_FX_MAP: Record<string, ActiveFxInfo> = {
  Oman: { code: 'OM', flag: '🇴🇲', name: 'Oman', currency: 'OMR', symbol: 'OMR', symbolAr: 'ر.ع.', factorToUsd: 0.3845, decimals: 3 },
  UAE: { code: 'AE', flag: '🇦🇪', name: 'UAE', currency: 'AED', symbol: 'AED', symbolAr: 'د.إ', factorToUsd: 3.6725, decimals: 2 },
  'Saudi Arabia': { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', currency: 'SAR', symbol: 'SAR', symbolAr: 'ر.س', factorToUsd: 3.75, decimals: 2 },
  Kuwait: { code: 'KW', flag: '🇰🇼', name: 'Kuwait', currency: 'KWD', symbol: 'KWD', symbolAr: 'د.ك', factorToUsd: 0.307, decimals: 3 },
  Qatar: { code: 'QA', flag: '🇶🇦', name: 'Qatar', currency: 'QAR', symbol: 'QAR', symbolAr: 'ر.ق', factorToUsd: 3.64, decimals: 2 },
  Bahrain: { code: 'BH', flag: '🇧🇭', name: 'Bahrain', currency: 'BHD', symbol: 'BHD', symbolAr: 'د.ب', factorToUsd: 0.376, decimals: 3 },
  India: { code: 'IN', flag: '🇮🇳', name: 'India', currency: 'INR', symbol: '₹', symbolAr: '₹', factorToUsd: 83.5, decimals: 2 },
  Pakistan: { code: 'PK', flag: '🇵🇰', name: 'Pakistan', currency: 'PKR', symbol: 'Rs', symbolAr: 'ر.ب', factorToUsd: 278.5, decimals: 2 },
  Bangladesh: { code: 'BD', flag: '🇧🇩', name: 'Bangladesh', currency: 'BDT', symbol: '৳', symbolAr: '৳', factorToUsd: 117.2, decimals: 2 },
  Indonesia: { code: 'ID', flag: '🇮🇩', name: 'Indonesia', currency: 'IDR', symbol: 'Rp', symbolAr: 'ر.ب', factorToUsd: 16250.0, decimals: 0 },
  'Sri Lanka': { code: 'LK', flag: '🇱🇰', name: 'Sri Lanka', currency: 'LKR', symbol: 'Rs', symbolAr: 'ر.س', factorToUsd: 302.5, decimals: 2 },
  Nepal: { code: 'NP', flag: '🇳🇵', name: 'Nepal', currency: 'NPR', symbol: 'Rs', symbolAr: 'ر.ن', factorToUsd: 133.5, decimals: 2 },
  Philippines: { code: 'PH', flag: '🇵🇭', name: 'Philippines', currency: 'PHP', symbol: '₱', symbolAr: '₱', factorToUsd: 58.5, decimals: 2 },
  Vietnam: { code: 'VN', flag: '🇻🇳', name: 'Vietnam', currency: 'VND', symbol: '₫', symbolAr: '₫', factorToUsd: 25450.0, decimals: 0 },
  Malaysia: { code: 'MY', flag: '🇲🇾', name: 'Malaysia', currency: 'MYR', symbol: 'RM', symbolAr: 'ر.م', factorToUsd: 4.71, decimals: 2 },
  Singapore: { code: 'SG', flag: '🇸🇬', name: 'Singapore', currency: 'SGD', symbol: 'S$', symbolAr: 'S$', factorToUsd: 1.34, decimals: 2 },
  Turkey: { code: 'TR', flag: '🇹🇷', name: 'Turkey', currency: 'TRY', symbol: '₺', symbolAr: '₺', factorToUsd: 32.5, decimals: 2 },
  Egypt: { code: 'EG', flag: '🇪🇬', name: 'Egypt', currency: 'EGP', symbol: 'E£', symbolAr: 'ج.م', factorToUsd: 48.2, decimals: 2 },
  Jordan: { code: 'JO', flag: '🇯🇴', name: 'Jordan', currency: 'JOD', symbol: 'JD', symbolAr: 'د.أ', factorToUsd: 0.709, decimals: 3 },
  Thailand: { code: 'TH', flag: '🇹🇭', name: 'Thailand', currency: 'THB', symbol: '฿', symbolAr: '฿', factorToUsd: 36.5, decimals: 2 },
  Maldives: { code: 'MV', flag: '🇲🇻', name: 'Maldives', currency: 'MVR', symbol: 'Rf', symbolAr: 'ر.ف', factorToUsd: 15.4, decimals: 2 },
  Kenya: { code: 'KE', flag: '🇰🇪', name: 'Kenya', currency: 'KES', symbol: 'KSh', symbolAr: 'ش.ك', factorToUsd: 129.0, decimals: 2 },
  'United States': { code: 'US', flag: '🇺🇸', name: 'United States', currency: 'USD', symbol: '$', symbolAr: '$', factorToUsd: 1.0, decimals: 2 },
  USA: { code: 'US', flag: '🇺🇸', name: 'United States', currency: 'USD', symbol: '$', symbolAr: '$', factorToUsd: 1.0, decimals: 2 },
  'United Kingdom': { code: 'GB', flag: '🇬🇧', name: 'United Kingdom', currency: 'GBP', symbol: '£', symbolAr: '£', factorToUsd: 0.785, decimals: 2 },
  Canada: { code: 'CA', flag: '🇨🇦', name: 'Canada', currency: 'CAD', symbol: 'CA$', symbolAr: 'CA$', factorToUsd: 1.36, decimals: 2 },
  Australia: { code: 'AU', flag: '🇦🇺', name: 'Australia', currency: 'AUD', symbol: 'AU$', symbolAr: 'AU$', factorToUsd: 1.51, decimals: 2 },
  Germany: { code: 'DE', flag: '🇩🇪', name: 'Germany', currency: 'EUR', symbol: '€', symbolAr: '€', factorToUsd: 0.92, decimals: 2 },
  France: { code: 'FR', flag: '🇫🇷', name: 'France', currency: 'EUR', symbol: '€', symbolAr: '€', factorToUsd: 0.92, decimals: 2 },
  Switzerland: { code: 'CH', flag: '🇨🇭', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', symbolAr: 'فرنك', factorToUsd: 0.89, decimals: 2 },
  'South Africa': { code: 'ZA', flag: '🇿🇦', name: 'South Africa', currency: 'ZAR', symbol: 'R', symbolAr: 'ر.ج', factorToUsd: 18.2, decimals: 2 },
};

interface TvThemePreset {
  id: SignageThemeId;
  name: string;
  nameAr: string;
  boardClass: string;
  cardClass: string;
  accentText: string;
  mutedText: string;
  badgeClass: string;
}

const TV_THEME_PRESETS: TvThemePreset[] = [
  {
    id: 'velvet-burgundy',
    name: 'Imperial Maroon',
    nameAr: 'العنابي الإمبراطوري',
    boardClass: 'bg-gradient-to-br from-[#2A050B] via-[#1C0408] to-[#120205] text-[#F5F3EF]',
    cardClass: 'bg-[#120205]/85 text-[#F5F3EF] shadow-[0_18px_36px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,235,205,0.14)]',
    accentText: 'text-[#DFC8A6]',
    mutedText: 'text-[#B5A99E]',
    badgeClass: 'pill-7d-recessed-active text-[#DFC8A6]',
  },
  {
    id: 'royal-emerald',
    name: 'Velvet Emerald',
    nameAr: 'الزمرد المخملي',
    boardClass: 'bg-gradient-to-br from-[#042920] via-[#06362A] to-[#021913] text-[#F5F3EF]',
    cardClass: 'bg-[#031C16]/88 text-[#F5F3EF] shadow-[0_18px_36px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,235,205,0.14)]',
    accentText: 'text-[#DFC8A6]',
    mutedText: 'text-[#B6C8C1]',
    badgeClass: 'pill-7d-recessed-active text-[#DFC8A6]',
  },
  {
    id: 'dark-obsidian',
    name: 'Espresso Obsidian',
    nameAr: 'الإسبريسو الداكن',
    boardClass: 'bg-gradient-to-br from-[#140D0B] via-[#100908] to-[#0A0808] text-[#F5F3EF]',
    cardClass: 'bg-[#09090B]/92 text-[#F5F3EF] shadow-[0_18px_36px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,235,205,0.14)]',
    accentText: 'text-[#DFC8A6]',
    mutedText: 'text-[#B5A99E]',
    badgeClass: 'pill-7d-recessed-active text-[#DFC8A6]',
  },
  {
    id: 'classic-bullion',
    name: 'Champagne Bronze',
    nameAr: 'البرونز الشامباني',
    boardClass: 'bg-gradient-to-br from-[#1E150C] via-[#18100A] to-[#0D0906] text-[#F5F3EF]',
    cardClass: 'bg-[#110B07]/90 text-[#F5F3EF] shadow-[0_18px_36px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,235,205,0.14)]',
    accentText: 'text-[#DFC8A6]',
    mutedText: 'text-[#C8B9A6]',
    badgeClass: 'pill-7d-recessed-active text-[#DFC8A6]',
  },
];

export function SaaSLandingPage({
  appState,
  selectedCountry,
  onCountryChange,
  selectedLang = 'en',
  isPortalOpen,
  onOpenPortal,
  onClosePortal,
  portalInitialTab = 'login',
  onLoginSuccess,
  onLaunchLiveSignage,
  onSelectTemplateTheme,
}: SaaSLandingPageProps) {
  // Dynamic 4-Model Ladies Editorial Hero Backdrop Slideshow (5s interval, 1.5s cross-fade)
  const [heroModelIdx, setHeroModelIdx] = useState(0);
  const parallaxBgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroModelIdx((prev) => (prev + 1) % HERO_MODEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(heroTimer);
  }, []);

  // Smooth Continuous Full-Page Parallax Depth Layer (GPU-accelerated on desktop & mobile)
  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (parallaxBgRef.current) {
          const offset = Math.min(window.scrollY * 0.14, 420);
          parallaxBgRef.current.style.transform = `translate3d(0, -${offset.toFixed(1)}px, 0) scale(1.12)`;
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const [activeTvIndex, setActiveTvIndex] = useState(0);
  const [isTvAutoSwipePaused, setIsTvAutoSwipePaused] = useState(false);
  const [tvAspectRatio, setTvAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [tvSlideIndex, setTvSlideIndex] = useState(0);

  const gallerySlides: Slide[] =
    appState.slides && appState.slides.length >= 8 ? appState.slides : DEFAULT_STATE.slides;

  const tvDragStartX = useRef<number | null>(null);

  const [demoUnit, setDemoUnit] = useState<'Gram' | 'Tola' | 'Ounce' | 'Pound' | 'KG'>('Gram');
  const [demoLang, setDemoLang] = useState<'en' | 'ar'>('en');
  const [isAutoLangActive, setIsAutoLangActive] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioSource, setAudioSource] = useState<'quran' | 'radio'>('quran');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Fullscreen Portal Drawer states
  const [portalTab, setPortalTab] = useState<'login' | 'register'>(portalInitialTab);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regForm, setRegForm] = useState({
    companyName: '',
    branch: '',
    contactName: '',
    email: '',
    phone: '',
    country: selectedCountry || 'Oman',
    username: '',
    password: '',
  });
  const [regSuccessMsg, setRegSuccessMsg] = useState('');

  // Quick Helpline Inquiry drawer toggle
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [queryName, setQueryName] = useState('');
  const [queryContact, setQueryContact] = useState('');
  const [queryMsg, setQueryMsg] = useState('');
  const [querySentMsg, setQuerySentMsg] = useState('');

  const isAr = selectedLang === 'ar';

  useEffect(() => {
    setPortalTab(portalInitialTab);
  }, [portalInitialTab]);

  useEffect(() => {
    setRegForm((prev) => ({ ...prev, country: selectedCountry || 'Oman' }));
  }, [selectedCountry]);

  useEffect(() => {
    if (isTvAutoSwipePaused) return;
    const timer = setInterval(() => {
      setActiveTvIndex((prev) => (prev + 1) % TV_THEME_PRESETS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isTvAutoSwipePaused]);

  useEffect(() => {
    if (gallerySlides.length === 0) return;
    const timer = setInterval(() => {
      setTvSlideIndex((prev) => (prev + 1) % gallerySlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [gallerySlides.length]);

  useEffect(() => {
    if (!isAutoLangActive) return;
    const interval = setInterval(() => {
      setDemoLang((prev) => (prev === 'en' ? 'ar' : 'en'));
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoLangActive]);

  useEffect(() => {
    if (!isAutoLangActive) {
      setDemoLang(selectedLang === 'ar' ? 'ar' : 'en');
    }
  }, [selectedLang, isAutoLangActive]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const selectTvTheme = (idx: number, pauseAuto = true) => {
    setActiveTvIndex(idx);
    if (pauseAuto) setIsTvAutoSwipePaused(true);
    const chosen = TV_THEME_PRESETS[idx];
    if (chosen) onSelectTemplateTheme?.(chosen.id);
  };

  const handleTvPointerDown = (e: React.PointerEvent) => {
    tvDragStartX.current = e.clientX;
  };

  const handleTvPointerUp = (e: React.PointerEvent) => {
    if (tvDragStartX.current === null) return;
    const dx = e.clientX - tvDragStartX.current;
    tvDragStartX.current = null;
    if (Math.abs(dx) < 40) return;
    const goNext = isAr ? dx > 0 : dx < 0;
    const nextIdx =
      (activeTvIndex + (goNext ? 1 : -1) + TV_THEME_PRESETS.length) % TV_THEME_PRESETS.length;
    selectTvTheme(nextIdx, true);
  };

  const toggleDemoAudio = (source?: 'quran' | 'radio') => {
    const nextSource = source ?? audioSource;
    const url =
      nextSource === 'quran'
        ? 'https://server8.mp3quran.net/afs/055.mp3'
        : 'https://n0a.radiojar.com/8s5u5tpdtwzuv';

    if (!audioRef.current) {
      audioRef.current = new Audio(url);
      audioRef.current.loop = true;
    }

    if (source && source !== audioSource) {
      setAudioSource(source);
      audioRef.current.src = url;
      audioRef.current.play().then(() => setIsAudioPlaying(true)).catch(() => setIsAudioPlaying(true));
      return;
    }

    if (isAudioPlaying) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    } else {
      audioRef.current.src = url;
      audioRef.current.play().then(() => setIsAudioPlaying(true)).catch(() => setIsAudioPlaying(true));
    }
  };

  // Live Gold & FX calculations
  const activeFx = COUNTRY_FX_MAP[selectedCountry] || COUNTRY_FX_MAP['Oman'];
  const spotOunceUsd = appState.ouncePrice || 2442.8;
  const usdGram24 = spotOunceUsd / 31.1034768;
  const omrGram24 = usdGram24 * 0.3845;
  const base24Gram = usdGram24 * activeFx.factorToUsd;

  const unitMultiplier =
    demoUnit === 'Tola'
      ? 11.6638038
      : demoUnit === 'Ounce'
        ? 31.1034768
        : demoUnit === 'Pound'
          ? 8
          : demoUnit === 'KG'
            ? 1000
            : 1;

  const formatRate = (karatRatio: number) =>
    (base24Gram * karatRatio * unitMultiplier).toLocaleString('en-US', {
      minimumFractionDigits: activeFx.decimals,
      maximumFractionDigits: activeFx.decimals,
    });

  const activeTheme = TV_THEME_PRESETS[activeTvIndex] || TV_THEME_PRESETS[0];
  const currentTvSlide = gallerySlides[tvSlideIndex] || gallerySlides[0];
  const activeHeroLook = HERO_MODEL_SLIDES[heroModelIdx] || HERO_MODEL_SLIDES[0];

  const getLocalPlanPrice = () => {
    switch (activeFx.code) {
      case 'OM':
        return '20 OMR';
      case 'AE':
        return '190 AED';
      case 'SA':
        return '195 SAR';
      case 'KW':
        return '16 KWD';
      case 'QA':
        return '189 QAR';
      case 'BH':
        return '19.5 BHD';
      case 'IN':
        return '₹4,350';
      case 'US':
        return '$52';
      default:
        return '20 OMR';
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const uNorm = username.trim().toLowerCase();
    const pRaw = password.trim();

    if (uNorm === 'admin adnex' && pRaw === 'adnex123') {
      onClosePortal();
      onLoginSuccess('superadmin', 'admin adnex');
      return;
    }

    if (
      (uNorm === 'modern' || uNorm === 'modern jewellery') &&
      (pRaw === 'MODERN123' || pRaw === 'Modern123')
    ) {
      onClosePortal();
      onLoginSuccess('user', 'MODERN JEWELLERY HOUSE L.L.C.');
      return;
    }

    const storedUsers: UserAccount[] = JSON.parse(localStorage.getItem('adnex_saas_users') || '[]');
    const matchedUser = storedUsers.find(
      (u) => u.username.toLowerCase() === uNorm && u.password === pRaw
    );

    if (matchedUser) {
      if (matchedUser.status === 'pending') {
        setLoginError('Your showroom account is awaiting Super Admin verification.');
        return;
      }
      if (matchedUser.status === 'rejected') {
        setLoginError('Your account request was declined. Contact +968 98675132.');
        return;
      }
      onClosePortal();
      onLoginSuccess('user', matchedUser.username, matchedUser);
      return;
    }

    if (uNorm === 'admin' && pRaw === appState.adminPass) {
      onClosePortal();
      onLoginSuccess('user', 'admin');
      return;
    }

    setLoginError('Invalid credentials. Tap "Fill Demo: MODERN / MODERN123" or contact support.');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: UserAccount = {
      id: 'usr_' + Date.now(),
      companyName: regForm.companyName,
      branch: regForm.branch,
      contactName: regForm.contactName || regForm.companyName,
      email: regForm.email,
      phone: regForm.phone,
      country: regForm.country,
      username: regForm.username || regForm.companyName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12),
      password: regForm.password,
      status: 'pending',
      createdAt: new Date().toISOString(),
      plan: 'trial',
      shopNameLocked: false,
      shopNameEditCount: 0,
    };

    const existingPending: UserAccount[] = JSON.parse(
      localStorage.getItem('adnex_saas_pending_accounts') || '[]'
    );
    existingPending.push(newReq);
    localStorage.setItem('adnex_saas_pending_accounts', JSON.stringify(existingPending));

    setRegSuccessMsg(
      'Your 7-day trial application is registered. ADNEX Super Admin will activate your showroom display shortly.'
    );
    setTimeout(() => {
      setRegSuccessMsg('');
      setPortalTab('login');
      setRegForm({
        companyName: '',
        branch: '',
        contactName: '',
        email: '',
        phone: '',
        country: selectedCountry || 'Oman',
        username: '',
        password: '',
      });
      onClosePortal();
    }, 2600);
  };

  const handleSendQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryMsg.trim()) return;

    const newQuery: HelplineQuery = {
      id: 'q_' + Date.now(),
      name: queryName || 'Showroom Visitor',
      contactInfo: queryContact || 'Not provided',
      message: queryMsg,
      createdAt: new Date().toISOString(),
      status: 'unread',
    };

    const existingQueries: HelplineQuery[] = JSON.parse(
      localStorage.getItem('adnex_saas_helpline_queries') || '[]'
    );
    existingQueries.push(newQuery);
    localStorage.setItem('adnex_saas_helpline_queries', JSON.stringify(existingQueries));

    setQuerySentMsg('Inquiry delivered to ADNEX Super Admin (+968 98675132).');
    setQueryName('');
    setQueryContact('');
    setQueryMsg('');
    setTimeout(() => setQuerySentMsg(''), 5000);
  };

  const tickerItems = [
    { label: '24K OMR', val: `${omrGram24.toFixed(3)} OMR/g` },
    { label: '22K OMR', val: `${(omrGram24 * (22 / 24)).toFixed(3)} OMR/g` },
    { label: '21K OMR', val: `${(omrGram24 * (21 / 24)).toFixed(3)} OMR/g` },
    { label: '18K OMR', val: `${(omrGram24 * (18 / 24)).toFixed(3)} OMR/g` },
    { label: '🇦🇪 UAE 24K', val: `${(usdGram24 * 3.6725).toFixed(2)} AED/g` },
    { label: '🇸🇦 SAUDI 24K', val: `${(usdGram24 * 3.75).toFixed(2)} SAR/g` },
    { label: '🇰🇼 KUWAIT 24K', val: `${(usdGram24 * 0.307).toFixed(3)} KWD/g` },
    { label: '🇺🇸 USA SPOT', val: `$${spotOunceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} / oz` },
  ];

  const makingChargePct = appState.makingChargePercent ?? 2;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="saas-no-outlines min-h-screen bg-[#0A0808] text-[#F5F3EF] flex flex-col font-sans relative overflow-x-hidden"
    >
      {/* =====================================================================
          CONTINUOUS FULL-PAGE PARALLAX LAYER (SEAMLESS VELVET MAROON & ESPRESSO DEPTH)
          Moves smoothly behind every section on scroll with zero harsh breaks or blue shifts
         ===================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0A0808]"
      >
        <div
          ref={parallaxBgRef}
          className="absolute -inset-y-48 inset-x-0 will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.12)' }}
        >
          <img
            src={parallaxEspressoAtelierImg}
            alt=""
            className="w-full h-full object-cover object-center opacity-32"
            referrerPolicy="no-referrer"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 74% 18%, rgba(42, 5, 11, 0.72) 0%, rgba(20, 13, 11, 0.84) 48%, rgba(10, 8, 8, 0.94) 100%)',
          }}
        />
      </div>

      {/* =====================================================================
          HERO STAGE: SINGLE DEEP VELVET MAROON (#26050B -> #120205) +
          DYNAMIC AUTO-CHANGING 4-MODEL LADIES EDITORIAL BACKDROP (WITHOUT PURDAH / HIJAB)
         ===================================================================== */}
      <section className="relative z-10 w-full min-h-[650px] lg:min-h-[770px] flex items-center overflow-hidden velvet-maroon-stage">
        {/* 4 Cross-Fading Luxury Ladies Jewelry Model Backdrop Layers with Ken Burns Slow Zoom */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          {HERO_MODEL_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.img}
              alt={slide.captionEn}
              className={`absolute inset-0 w-full h-full object-cover object-top sm:object-center animate-luxury-zoom transition-opacity duration-[1500ms] ease-in-out ${
                idx === heroModelIdx ? 'opacity-100' : 'opacity-0'
              }`}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = promo1Img;
              }}
            />
          ))}
        </div>

        {/* Velvet Maroon Editorial Vignette Mask (preserves model right-center, deepens left for type contrast) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#120205]/94 via-[#26050B]/68 to-[#120205]/20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0808] via-transparent to-[#120205]/45 pointer-events-none"
        />

        {/* Subtle Arabic Calligraphic Watermark */}
        <div
          aria-hidden="true"
          dir="rtl"
          className="pointer-events-none select-none absolute inset-x-0 bottom-6 lg:bottom-10 flex justify-center overflow-hidden z-10"
        >
          <span className="font-amiri text-[74px] sm:text-[138px] lg:text-[196px] leading-none maroon-watermark whitespace-nowrap">
            أدنيكس للمجوهرات
          </span>
        </div>

        {/* Asymmetric Left / Right Editorial Hero Layout (Zero Stray Badges or Extra Logos) */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            {/* Left Column: Clean Editorial Headline, Subheadline & Champagne-Bronze CTA */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-editorial-serif font-semibold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#F5F3EF] leading-[1.03] [text-wrap:balance]">
                {isAr ? (
                  <span className="font-amiri leading-[1.18] block">
                    تحكّم بواجهة دارك.{' '}
                    <span className="bronze-metallic-text italic">أتمتة الذهب المباشرة.</span>
                  </span>
                ) : (
                  <>
                    Command Your Maison.{' '}
                    <span className="italic font-normal bronze-metallic-text">
                      Live Gold Automation.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#F5F3EF]/85 max-w-xl leading-relaxed">
                {isAr
                  ? 'نظام العرض التلفزيوني الفاخر والتجارة الذهبية والذكاء البصري لدور المجوهرات في عُمان والخليج — مزامنة حية كل ١٥ ثانية.'
                  : 'Precision Smart TV bullion signage, gold-weight commerce, and haute joaillerie AI experiences engineered in Muscat for GCC jewellery houses.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('auto-tv-showcase')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="btn-champagne-bronze px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase inline-flex items-center gap-3 cursor-pointer whitespace-nowrap"
                >
                  <span>{isAr ? 'استكشف شاشة التلفزيون الحية' : 'Explore Live TV Signage'}</span>
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('about-adnex')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="pill-7d-extruded px-6 py-4 rounded-full text-xs font-semibold tracking-widest uppercase text-[#DFC8A6] hover:text-[#F5F3EF] cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'اكتشف أدنيكس' : 'About Suite'}
                </button>
              </div>
            </div>

            {/* Right Column: Raised 7D Tactile Trust Card + Live Look Selector */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="surface-7d-maroon-glass rounded-[28px] p-6 sm:p-7 max-w-sm w-full space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFC8A6]">
                    <Star className="w-4 h-4 fill-[#C8AD88] text-[#C8AD88] shrink-0" />
                    <span>
                      {isAr ? '٤.٩★ تقييم · مزامنة ١٥ ثانية' : '4.9★ Rated • 15s Live Sync'}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C8AD88]">
                    {activeFx.flag} {activeFx.currency}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
                  <div className="surface-7d-well rounded-2xl p-3.5">
                    <span className="block text-[10px] uppercase tracking-wider text-[#B5A99E]">
                      24K · 999.9
                    </span>
                    <span className="text-lg font-extrabold text-[#F5F3EF]">
                      {base24Gram.toFixed(activeFx.decimals)} {activeFx.currency}
                    </span>
                  </div>
                  <div className="surface-7d-well rounded-2xl p-3.5">
                    <span className="block text-[10px] uppercase tracking-wider text-[#B5A99E]">
                      22K · 916
                    </span>
                    <span className="text-lg font-extrabold text-[#DFC8A6]">
                      {(base24Gram * (22 / 24)).toFixed(activeFx.decimals)} {activeFx.currency}
                    </span>
                  </div>
                </div>

                {/* Active Model Look Caption & Tactile Selector Dots */}
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-[10.5px] font-mono text-[#DFC8A6]/90 truncate">
                    {isAr ? activeHeroLook.captionAr : activeHeroLook.captionEn}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {HERO_MODEL_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Hero look ${idx + 1}`}
                        onClick={() => setHeroModelIdx(idx)}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === heroModelIdx ? 'w-6 bg-[#C8AD88]' : 'w-1.5 bg-[#F5F3EF]/30 hover:bg-[#F5F3EF]/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CONTINUOUS LIVE GOLD PRICE TICKER BELT (BORDERLESS #0A0808)
         ===================================================================== */}
      <div className="w-full bg-[#0A0808] py-3.5 ticker-container shadow-[0_14px_34px_rgba(0,0,0,0.88)] relative z-20">
        <div className="ticker-wrapper">
          {[0, 1].map((dup) => (
            <span key={dup} className="inline-flex items-center gap-8 pr-8 text-xs font-mono tabular-nums">
              {tickerItems.map((item, idx) => (
                <span key={`${dup}-${idx}`} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span className="text-[#C8AD88] font-semibold tracking-wider uppercase text-[11px]">
                    {item.label}
                  </span>
                  <span className="text-[#F5F3EF] font-bold">{item.val}</span>
                  <span className="text-[#C8AD88]/40" aria-hidden="true">
                    ◆
                  </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SECTION 01: ABOUT ADNEX JEWELLERY SUITE (CONTINUOUS PARALLAX SCRIM)
         ===================================================================== */}
      <section
        id="about-adnex"
        className="relative z-10 w-full py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#0A0808]/84 via-[#140D0B]/74 to-[#0A0808]/76"
      >

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.28em] text-[#C8AD88] block">
                {isAr ? '٠١ · عن أدنيكس للمجوهرات' : '01 · About ADNEX Jewellery Suite'}
              </span>
              <h2 className="font-editorial-serif font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#F5F3EF] leading-[1.06] [text-wrap:balance]">
                {isAr ? (
                  <span className="font-amiri leading-snug">
                    ١٣+ عاماً من <span className="bronze-metallic-text">هندسة التجزئة الفاخرة</span> في الخليج.
                  </span>
                ) : (
                  <>
                    13+ Years of{' '}
                    <span className="italic font-normal text-[#C8AD88]">
                      GCC Luxury Retail Engineering.
                    </span>
                  </>
                )}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#F5F3EF]/85 leading-relaxed">
                {isAr
                  ? 'تطوّر شركة ADNEX Solution (بقيادة عدنان ثوثاثيل في مسقط) بنية رقمية متكاملة تجمع بين شاشات العرض الفورية للسبائك والذكاء الاصطناعي وتجربة العميل داخل أرقى معارض الذهب والألماس.'
                  : 'Engineered in Muscat by ADNEX Solution, our flagship platform replaces fragmented spreadsheets and static screens with synchronized live bullion boards, AI studio media, and uninterrupted showroom uptime.'}
              </p>
            </div>
          </div>

          {/* 3 Raised 7D Tactile Executive Metric Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="surface-7d-espresso rounded-[28px] p-7 space-y-2.5">
              <span className="font-mono text-3xl sm:text-4xl font-bold bronze-metallic-text block">
                13+ YRS
              </span>
              <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                {isAr ? 'خبرة هندسية خليجية' : 'GCC Retail Engineering'}
              </h3>
              <p className="text-xs sm:text-sm text-[#B5A99E] leading-relaxed">
                {isAr
                  ? 'أنظمة مصممة خصيصاً لمعارض الذهب في عُمان والإمارات والسعودية والكويت.'
                  : 'Purpose-built retail automation powering high-trust bullion & bridal houses across Oman and GCC.'}
              </p>
            </div>

            <div className="surface-7d-espresso rounded-[28px] p-7 space-y-2.5">
              <span className="font-mono text-3xl sm:text-4xl font-bold bronze-metallic-text block">
                15 SEC
              </span>
              <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                {isAr ? 'مزامنة أسعار حية' : 'Live Bullion Sync'}
              </h3>
              <p className="text-xs sm:text-sm text-[#B5A99E] leading-relaxed">
                {isAr
                  ? 'تحديث فوري لأونصة الذهب وعيارات ٢٤ و٢٢ و٢١ و١٨ مع احتساب المصنعية.'
                  : 'Zero-lag XAU spot conversion across 30+ currencies with live making-charge markups.'}
              </p>
            </div>

            <div className="surface-7d-espresso rounded-[28px] p-7 space-y-2.5">
              <span className="font-mono text-3xl sm:text-4xl font-bold bronze-metallic-text block">
                24 / 7
              </span>
              <h3 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                {isAr ? 'بث مستمر بدون إنترنت' : 'Offline Cache Broadcast'}
              </h3>
              <p className="text-xs sm:text-sm text-[#B5A99E] leading-relaxed">
                {isAr
                  ? 'حفظ محلي تلقائي يضمن استمرار شاشات العرض دون توقف حتى عند ضعف الشبكة.'
                  : 'Resilient local caching keeps Smart TV displays and 3D media running seamlessly around the clock.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: 360° DIGITAL ECOSYSTEM FOR JEWELLERS (#0A0808)
         ===================================================================== */}
      <AgencyDigitalSuite
        isAr={isAr}
        slides={gallerySlides}
        base24Gram={base24Gram}
        activeFx={activeFx}
        makingChargePercent={makingChargePct}
        onJumpToTvShowcase={() =>
          document.getElementById('auto-tv-showcase')?.scrollIntoView({ behavior: 'smooth' })
        }
      />

      {/* =====================================================================
          DEDICATED SILVER 999/925 ATELIER, LUXURY WATCHES (MEN'S & WOMEN'S) & 7D VISITING CARD STUDIO
         ===================================================================== */}
      <SilverAndHorologySuite
        isAr={isAr}
        base24Gram={base24Gram}
        spotOunceUsd={spotOunceUsd}
        activeFx={activeFx}
        makingChargePercent={makingChargePct}
        onLaunchSignageTheme={(theme) => onLaunchLiveSignage(theme)}
      />

      {/* =====================================================================
          SECTION 03: LIVE TV SIGNAGE ENGINE (16:9 & 9:16 OVER CONTINUOUS PARALLAX)
         ===================================================================== */}
      <section
        id="auto-tv-showcase"
        className="relative z-10 w-full parallax-stage py-20 sm:py-28 overflow-hidden"
        style={{ backgroundImage: `url(${parallaxBanglesMacroImg})` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0808]/86 via-[#140D0B]/80 to-[#0A0808]/88 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.28em] text-[#C8AD88] block">
                {isAr ? '٠٣ · محرك شاشات التلفزيون المباشر' : '03 · Live TV Signage Engine'}
              </span>
              <h2 className="font-editorial-serif font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F5F3EF] leading-[1.06]">
                {isAr ? (
                  <span className="font-amiri leading-snug">
                    شاشات العرض الحية. <span className="bronze-metallic-text">١٦:٩ أفقي و٩:١٦ عمودي.</span>
                  </span>
                ) : (
                  <>
                    16:9 Landscape &{' '}
                    <span className="italic font-normal text-[#C8AD88]">9:16 Portrait.</span>
                  </>
                )}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* 16:9 Landscape vs 9:16 Portrait Tactile Toggle */}
              <div className="flex items-center gap-1.5 surface-7d-well p-1.5 rounded-full">
                <button
                  type="button"
                  onClick={() => setTvAspectRatio('16:9')}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    tvAspectRatio === '16:9' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>16:9 TV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTvAspectRatio('9:16')}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    tvAspectRatio === '9:16' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>9:16 Portrait</span>
                </button>
              </div>

              {/* 7D Tactile Theme Selector Pills */}
              <div className="flex flex-wrap items-center gap-1.5 surface-7d-well p-1.5 rounded-full">
                {TV_THEME_PRESETS.map((theme, idx) => {
                  const isActive = activeTvIndex === idx;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => selectTvTheme(idx, true)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        isActive ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                      }`}
                    >
                      {isAr ? theme.nameAr : theme.name}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsTvAutoSwipePaused((p) => !p)}
                aria-label={isTvAutoSwipePaused ? 'Resume Auto Swipe' : 'Pause Auto Swipe'}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                  isTvAutoSwipePaused ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                }`}
              >
                {isTvAutoSwipePaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Raised 7D Smart TV Viewport (Zero 1px borders inside) */}
          <div
            className={`relative rounded-[28px] overflow-hidden shadow-[0_32px_72px_rgba(0,0,0,0.88),inset_0_1px_1px_rgba(255,235,205,0.16)] bg-[#0A0808] transition-all duration-500 touch-pan-y ${
              tvAspectRatio === '9:16' ? 'max-w-[400px] mx-auto' : 'w-full'
            }`}
            onPointerDown={handleTvPointerDown}
            onPointerUp={handleTvPointerUp}
            onMouseEnter={() => setIsTvAutoSwipePaused(true)}
            onMouseLeave={() => setIsTvAutoSwipePaused(false)}
          >
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateX(${isAr ? activeTvIndex * 100 : -activeTvIndex * 100}%)`,
              }}
            >
              {TV_THEME_PRESETS.map((tpl) => (
                <div
                  key={tpl.id}
                  className={`w-full shrink-0 ${tvAspectRatio === '9:16' ? 'p-4' : 'p-5 sm:p-7 lg:p-9'} ${tpl.boardClass}`}
                >
                  {/* TV Inner Top Identity Bar — Zero border-b */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <AdnexGoldEmblem className="w-9 h-9 shrink-0" />
                      <div className="min-w-0">
                        <h3 className={`font-editorial-serif font-bold text-sm sm:text-base tracking-wider truncate ${tpl.accentText}`}>
                          {demoLang === 'ar' ? 'مودرن جيويلري هاوس ش.م.م' : 'MODERN JEWELLERY HOUSE L.L.C.'}
                        </h3>
                        <p className={`text-[10px] font-mono truncate ${tpl.mutedText}`}>
                          {tpl.name} · {activeFx.flag} {activeFx.currency}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-3 py-1 rounded-full text-[9.5px] font-bold ${tpl.badgeClass}`}>
                        {demoLang === 'ar'
                          ? `المصنعية ${makingChargePct}٪`
                          : `MAKING ${makingChargePct}%`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsAutoLangActive((prev) => !prev)}
                        className={`px-3 py-1 rounded-full text-[9.5px] font-mono font-semibold flex items-center gap-1 cursor-pointer ${
                          isAutoLangActive ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                        }`}
                      >
                        <Languages className="w-3 h-3 text-[#C8AD88]" />
                        <span>{isAutoLangActive ? `5S (${demoLang.toUpperCase()})` : demoLang.toUpperCase()}</span>
                      </button>
                    </div>
                  </div>

                  {/* Split TV Content */}
                  <div
                    className={`grid gap-4 items-stretch ${
                      tvAspectRatio === '9:16' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
                    }`}
                  >
                    {/* Media Carousel syncing live with the 10-photo library + Audio Bar */}
                    <div
                      className={`${
                        tvAspectRatio === '9:16' ? '' : 'lg:col-span-5'
                      } flex flex-col gap-3`}
                    >
                      <div
                        className={`relative flex-1 ${
                          tvAspectRatio === '9:16' ? 'h-[230px]' : 'min-h-[230px]'
                        } rounded-2xl overflow-hidden bg-black shadow-[0_18px_36px_rgba(0,0,0,0.75)]`}
                      >
                        <img
                          key={currentTvSlide.img}
                          src={currentTvSlide.img || promo1Img}
                          alt={currentTvSlide.titleEn}
                          className="w-full h-full object-cover animate-luxury-zoom"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = promo1Img;
                          }}
                        />
                        <div className="absolute top-3 ltr:left-3 rtl:right-3 px-2.5 py-0.5 rounded-full bg-black/75 text-[9px] font-mono text-[#DFC8A6]">
                          {currentTvSlide.code || `#${tvSlideIndex + 1}`}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-4">
                          <span className="text-[9.5px] font-mono uppercase tracking-[0.2em] text-[#C8AD88]">
                            {demoLang === 'ar' ? currentTvSlide.subAr : currentTvSlide.subEn}
                          </span>
                          <p className="font-editorial-serif italic text-base sm:text-lg text-[#F5F3EF] truncate">
                            {demoLang === 'ar' ? currentTvSlide.titleAr : currentTvSlide.titleEn}
                          </p>
                        </div>
                      </div>

                      {/* 7D Tactile Quran & Radio Mini Player */}
                      <div className={`rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 ${tpl.cardClass}`}>
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleDemoAudio()}
                            aria-label="Toggle Signage Audio"
                            className="w-7 h-7 rounded-full btn-champagne-bronze flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            {isAudioPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                          </button>
                          <div className="min-w-0">
                            <span className="block text-[10.5px] font-bold truncate">
                              {audioSource === 'quran' ? 'Surah Ar-Rahman' : 'Muscat Bullion FM'}
                            </span>
                            <span className={`block text-[8.5px] truncate ${tpl.mutedText}`}>
                              {isAudioPlaying ? 'Streaming Live' : 'Quran / Radio'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleDemoAudio('quran')}
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold cursor-pointer ${
                              audioSource === 'quran' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                            }`}
                          >
                            Quran
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleDemoAudio('radio')}
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold cursor-pointer flex items-center gap-0.5 ${
                              audioSource === 'radio' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                            }`}
                          >
                            <Radio className="w-2.5 h-2.5" />
                            <span>FM</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Weight Units + 4 Karat Cards + 7D Sparkline (Zero border lines) */}
                    <div
                      className={`${
                        tvAspectRatio === '9:16' ? '' : 'lg:col-span-7'
                      } flex flex-col justify-between gap-3`}
                    >
                      <div className={`rounded-2xl p-2.5 flex flex-wrap items-center justify-between gap-1.5 ${tpl.cardClass}`}>
                        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-wider px-1.5">
                          <Coins className="w-3 h-3 text-[#C8AD88]" />
                          <span>{isAr ? 'الوحدة:' : 'Unit:'}</span>
                        </span>
                        <div className="flex flex-wrap items-center gap-1">
                          {(['Gram', 'Tola', 'Ounce', 'Pound', 'KG'] as const).map((u) => (
                            <button
                              key={u}
                              type="button"
                              onClick={() => setDemoUnit(u)}
                              className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-mono font-bold transition-all cursor-pointer ${
                                demoUnit === u ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                              }`}
                            >
                              {u}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 24K / 22K / 21K / 18K Grid */}
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { k: '24K', ar: 'عيار ٢٤', fin: '999.9', ratio: 1 },
                          { k: '22K', ar: 'عيار ٢٢', fin: '916', ratio: 22 / 24 },
                          { k: '21K', ar: 'عيار ٢١', fin: '875', ratio: 21 / 24 },
                          { k: '18K', ar: 'عيار ١٨', fin: '750', ratio: 18 / 24 },
                        ].map((item) => (
                          <div key={item.k} className={`rounded-2xl p-3.5 ${tpl.cardClass}`}>
                            <div className="flex items-center justify-between text-[9.5px] font-semibold mb-1">
                              <span className={tpl.accentText}>
                                {demoLang === 'ar' ? item.ar : `${item.k} GOLD`}
                              </span>
                              <span className={`font-mono ${tpl.mutedText}`}>{item.fin}</span>
                            </div>
                            <div className={`font-mono tabular-nums text-lg sm:text-xl font-extrabold ${tpl.accentText}`}>
                              {formatRate(item.ratio)}
                            </div>
                            <div className={`text-[9.5px] font-mono mt-0.5 ${tpl.mutedText}`}>
                              {activeFx.currency} / {demoUnit}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Multi-Metal Strip: Silver (999, 925) & Rose Gold (22K, 18K) */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'ag999', en: 'Silver 999', ar: 'فضة ٩٩٩', ratio: 1 / 81.5, color: 'text-slate-200' },
                          { id: 'ag925', en: 'Silver 925', ar: 'فضة ٩٢٥', ratio: 0.925 / 81.5, color: 'text-slate-300' },
                          { id: 'rg22', en: 'Rose 22K', ar: 'وردي ٢٢', ratio: (22 / 24) * 1.012, color: 'text-[#EAB8A8]' },
                          { id: 'rg18', en: 'Rose 18K', ar: 'وردي ١٨', ratio: (18 / 24) * 1.028, color: 'text-[#EAB8A8]' },
                        ].map((metal) => (
                          <div key={metal.id} className={`rounded-xl px-2.5 py-2 ${tpl.cardClass}`}>
                            <span className={`block text-[8.5px] font-bold uppercase tracking-wider truncate ${metal.color}`}>
                              {demoLang === 'ar' ? metal.ar : metal.en}
                            </span>
                            <span className="block font-mono tabular-nums text-xs font-extrabold text-[#F5F3EF] mt-0.5">
                              {formatRate(metal.ratio)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* 7-Day Trend Strip */}
                      <div className={`rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 ${tpl.cardClass}`}>
                        <div>
                          <span className={`text-[9.5px] font-semibold uppercase tracking-wider flex items-center gap-1 ${tpl.mutedText}`}>
                            <TrendingUp className="w-3 h-3 text-[#C8AD88]" />
                            <span>Spot XAU / USD</span>
                          </span>
                          <span className={`font-mono tabular-nums text-xs sm:text-sm font-extrabold ${tpl.accentText}`}>
                            ${spotOunceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} / oz
                          </span>
                        </div>
                        <svg className="w-28 sm:w-44 h-7 overflow-visible" viewBox="0 0 220 36">
                          <path
                            d="M 0 30 C 35 26, 45 14, 80 18 C 115 22, 130 6, 165 12 C 185 16, 200 5, 220 3"
                            fill="none"
                            stroke="#C8AD88"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          <circle cx="220" cy="3" r="3" fill="#DFC8A6" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Control Bar inside Smart TV Container (Zero border-t) */}
            <div className="bg-[#120205] px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {TV_THEME_PRESETS.map((tpl, idx) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => selectTvTheme(idx, true)}
                    aria-label={`Preview ${tpl.name}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeTvIndex === idx ? 'w-8 bg-[#C8AD88]' : 'w-2 bg-[#F5F3EF]/25 hover:bg-[#F5F3EF]/55'
                    }`}
                  />
                ))}
                <span className="text-[11px] font-mono text-[#B5A99E] ltr:ml-2 rtl:mr-2">
                  {activeTheme.name} ({activeTvIndex + 1}/{TV_THEME_PRESETS.length})
                </span>
              </div>

              <button
                type="button"
                onClick={() => onLaunchLiveSignage(activeTheme.id)}
                className="btn-champagne-bronze rounded-full px-6 py-3 text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isAr ? 'تشغيل شاشة التلفزيون كاملة' : 'Launch Fullscreen TV Signage'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: TRANSPARENT PLANS & DIRECT CONCIERGE (SEAMLESS PARALLAX SCRIM)
         ===================================================================== */}
      <section className="relative z-10 w-full bg-gradient-to-b from-[#0A0808]/82 via-[#140D0B]/74 to-[#120205]/92 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.28em] text-[#C8AD88] block">
                {isAr ? '٠٤ · الباقات والأسواق العالمية' : '04 · Transparent Plans & Direct Concierge'}
              </span>
              <h2 className="font-editorial-serif font-semibold text-4xl sm:text-5xl text-[#F5F3EF]">
                {isAr ? (
                  <span className="font-amiri">اختر باقة معرضك</span>
                ) : (
                  <>
                    Membership & <span className="italic font-normal text-[#C8AD88]">Showroom Access</span>
                  </>
                )}
              </h2>
            </div>

            {onCountryChange && (
              <div className="flex items-center gap-2.5 rounded-full surface-7d-espresso px-5 py-2.5">
                <Globe className="w-4 h-4 text-[#C8AD88] shrink-0" />
                <span className="text-xs font-semibold text-[#B5A99E]">
                  {isAr ? 'السوق:' : 'Market:'}
                </span>
                <select
                  aria-label="Select Showroom Country & Currency"
                  value={selectedCountry}
                  onChange={(e) => onCountryChange(e.target.value)}
                  className="bg-transparent text-xs font-bold text-[#DFC8A6] cursor-pointer"
                >
                  {COUNTRIES.map((c) => (
                    <option
                      key={c.code}
                      value={c.name}
                      className="bg-[#140D0B] text-[#F5F3EF]"
                    >
                      {c.flag} {c.name} ({c.currency})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Raised 7D Tactile Pricing Surfaces */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Card 1: 7-Day Free Trial */}
            <div className="surface-7d-espresso rounded-[28px] p-7 sm:p-9 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8AD88]">
                      {isAr ? 'التجربة الاستكشافية' : 'Discovery Access'}
                    </span>
                    <h3 className="font-editorial-serif font-semibold text-2xl sm:text-3xl text-[#F5F3EF] mt-1">
                      {isAr ? 'تجربة مجانية ٧ أيام' : '7-Day Free Trial'}
                    </h3>
                  </div>
                  <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold bronze-metallic-text">
                    0 OMR
                  </span>
                </div>

                <p className="text-sm text-[#B5A99E] leading-relaxed">
                  {isAr
                    ? 'اختبر شاشة معرضك فوراً بدون بطاقة ائتمان، مع مزامنة أسعار الذهب العالمية وقوالب العرض الأربعة.'
                    : 'Test your showroom display immediately with zero credit card commitment, full 15-second live gold sync, and bilingual rotation.'}
                </p>

                <ul className="space-y-3 text-sm text-[#F5F3EF]/90 pt-1">
                  {[
                    isAr ? 'تحديث تلقائي لأسعار 24K و22K و21K و18K' : 'Live 24K, 22K, 21K & 18K rate synchronization',
                    isAr ? 'تبديل وحدات الغرام والتولة والأونصة والكيلو' : 'Gram, Tola, Ounce, Pound & KG unit switching',
                    isAr ? 'عرض ثنائي اللغة (العربية والإنجليزية)' : 'Automatic Arabic & English bilingual display loop',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#C8AD88] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenPortal('register')}
                className="w-full rounded-full py-3.5 px-6 pill-7d-extruded text-[#DFC8A6] hover:text-[#F5F3EF] text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isAr ? 'ابدأ التجربة المجانية' : 'Start 7-Day Free Trial'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Card 2: Pro Showroom Suite (Velvet Maroon Feature Stage) */}
            <div className="velvet-maroon-stage rounded-[28px] p-7 sm:p-9 text-[#F5F3EF] flex flex-col justify-between space-y-8 relative overflow-hidden">
              <div className="space-y-5 relative z-10">
                <div className="flex items-center justify-between pb-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8AD88]">
                      {isAr ? 'الباقة المميزة للمعارض' : 'Signature Maison Plan'}
                    </span>
                    <h3 className="font-editorial-serif font-semibold text-2xl sm:text-3xl text-[#F5F3EF] mt-1">
                      {isAr ? 'خطة المعارض الاحترافية' : 'Pro Showroom Suite'}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#DFC8A6] block">
                      20 OMR
                    </span>
                    <span className="text-[11px] font-mono text-[#C8AD88]">
                      {isAr ? 'شهرياً' : '/ Month'}
                      {activeFx.code !== 'OM' ? ` · ~${getLocalPlanPrice()}` : ''}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#F5F3EF]/82 leading-relaxed">
                  {isAr
                    ? 'كل ما تحتاجه سلاسل المجوهرات الفاخرة: شاشات غير محدودة، فيديوهات 3D، تنبيهات الأسعار، وربط مباشر مع جوجل سلايدز.'
                    : 'Complete cloud broadcast suite for flagship showrooms: unlimited TVs, custom 3D showcase video, price milestone alerts, and priority concierge support.'}
                </p>

                <ul className="space-y-3 text-sm text-[#F5F3EF]/95 pt-1">
                  {[
                    isAr ? 'شاشات تلفزيون وكشك عمودي غير محدودة' : 'Unlimited landscape Smart TVs & vertical kiosks',
                    isAr ? 'فيديوهات 3D وجوجل سلايدز ورمز QR للمتجر' : 'Custom 3D showcase video, Google Slides & store QR code',
                    isAr ? 'تنبيهات الأسعار الفورية + إشعارات Gmail' : 'Custom price milestone alerts & Gmail notifications',
                    isAr ? 'بث القرآن الكريم والراديو مع حفظ محلي 24/7' : 'Quran & FM audio stream with 24/7 offline cache',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#C8AD88] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenPortal('register')}
                className="w-full btn-champagne-bronze rounded-full py-3.5 px-6 text-xs font-extrabold uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer relative z-10"
              >
                <span>{isAr ? 'تفعيل باقة المعارض' : 'Activate Pro Showroom Suite'}</span>
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Direct WhatsApp (+968 98675132) Concierge */}
          <div className="surface-7d-espresso rounded-[28px] p-6 sm:p-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.24em] text-[#C8AD88] block">
                  {isAr ? 'دعم مباشر للمعارض' : 'Direct Concierge & Helpline'}
                </span>
                <h3 className="font-editorial-serif font-semibold text-2xl sm:text-3xl text-[#F5F3EF]">
                  {isAr ? <span className="font-amiri">تواصل فوري بلمسة واحدة</span> : 'Instant Showroom Concierge'}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://wa.me/96898675132"
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] px-5 py-2 rounded-full btn-champagne-bronze text-xs font-extrabold inline-flex items-center gap-2 transition-all whitespace-nowrap"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp +968 98675132</span>
                </a>

                <a
                  href="tel:+96898675132"
                  className="min-h-[44px] px-5 py-2 rounded-full pill-7d-extruded text-[#DFC8A6] hover:text-[#F5F3EF] text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#C8AD88]" />
                  <span>{isAr ? 'اتصال مباشر' : 'Direct Call'}</span>
                </a>

                <a
                  href="mailto:contactadnex@gmail.com"
                  className="min-h-[44px] px-5 py-2 rounded-full pill-7d-extruded text-[#DFC8A6] hover:text-[#F5F3EF] text-xs font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C8AD88]" />
                  <span>contactadnex@gmail.com</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowInquiryForm((v) => !v)}
                  className={`min-h-[44px] px-5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    showInquiryForm ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                  }`}
                >
                  <Send className="w-3.5 h-3.5 text-[#C8AD88]" />
                  <span>{isAr ? 'رسالة سريعة' : 'Message Admin'}</span>
                </button>
              </div>
            </div>

            {showInquiryForm && (
              <form
                onSubmit={handleSendQuery}
                className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-3"
              >
                <input
                  type="text"
                  placeholder={isAr ? 'اسمك أو اسم المعرض' : 'Showroom or Your Name'}
                  value={queryName}
                  onChange={(e) => setQueryName(e.target.value)}
                  className="md:col-span-3 rounded-2xl surface-7d-well px-4 py-3 text-xs text-[#F5F3EF] placeholder:text-[#B5A99E]/55"
                />
                <input
                  type="text"
                  placeholder={isAr ? 'رقم الجوال أو واتساب' : 'Phone / WhatsApp'}
                  value={queryContact}
                  onChange={(e) => setQueryContact(e.target.value)}
                  className="md:col-span-3 rounded-2xl surface-7d-well px-4 py-3 text-xs text-[#F5F3EF] placeholder:text-[#B5A99E]/55"
                />
                <input
                  type="text"
                  required
                  placeholder={isAr ? 'اكتب رسالتك هنا...' : 'How can we transform your jewellery showroom?'}
                  value={queryMsg}
                  onChange={(e) => setQueryMsg(e.target.value)}
                  className="md:col-span-4 rounded-2xl surface-7d-well px-4 py-3 text-xs text-[#F5F3EF] placeholder:text-[#B5A99E]/55"
                />
                <button
                  type="submit"
                  className="md:col-span-2 rounded-2xl btn-champagne-bronze text-xs font-extrabold uppercase tracking-wider px-4 py-3 cursor-pointer"
                >
                  {isAr ? 'إرسال' : 'Send'}
                </button>
                {querySentMsg && (
                  <p className="md:col-span-12 text-xs font-semibold text-[#DFC8A6]">
                    {querySentMsg}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          QUIET LUXURY FOOTER (BORDERLESS DEEP VELVET MAROON / OBSIDIAN)
         ===================================================================== */}
      <footer className="relative z-10 mt-auto bg-[#120205]/96 text-[#F5F3EF] shadow-[0_-18px_48px_rgba(0,0,0,0.85)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-3.5">
            <AdnexGoldEmblem className="w-10 h-10 shrink-0" />
            <div className="space-y-1">
              <p className="font-semibold text-[#DFC8A6]">
                Powered by ADNEX SOLUTION (adnexsolution.online) • Muscat, Sultanate of Oman
              </p>
              <p className="text-[11px] text-[#B5A99E] flex items-center gap-2.5 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C8AD88]" /> Muscat, Oman
                </span>
                <span>·</span>
                <a
                  href="https://adnexsolution.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFC8A6] underline-offset-2 hover:underline"
                >
                  adnexsolution.com
                </a>
                <span>·</span>
                <a
                  href="https://www.instagram.com/adnex_solution"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#DFC8A6]"
                >
                  <Instagram className="w-3 h-3" /> @adnex_solution
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenPortal('login')}
              className="text-xs font-semibold text-[#DFC8A6] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{isAr ? 'بوابة المعرض' : 'Showroom Portal'}</span>
              <ChevronRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => onLaunchLiveSignage(activeTheme.id)}
              className="btn-champagne-bronze rounded-full px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isAr ? 'شاشة العرض' : 'Launch TV'}</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          DEDICATED FULL-SCREEN SHOWROOM PORTAL DRAWER (7D TACTILE MAROON & ESPRESSO)
         ===================================================================== */}
      {isPortalOpen && (
        <div
          className="fixed inset-0 z-[70] flex bg-[#0A0808]/90 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Showroom Portal Sign In & Account Creation"
        >
          <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
            {/* Left Deep Velvet Maroon Brand Panel */}
            <div className="lg:col-span-5 velvet-maroon-stage text-[#F5F3EF] p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AdnexGoldEmblem className="w-10 h-10 shrink-0" />
                  <span className="font-editorial-serif font-bold text-base tracking-[0.2em] text-[#DFC8A6]">
                    ADNEX PORTAL
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClosePortal}
                  aria-label="Close Portal"
                  className="lg:hidden w-10 h-10 rounded-full pill-7d-extruded flex items-center justify-center text-[#F5F3EF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-8 lg:py-0 space-y-6">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#C8AD88] block">
                  {isAr ? 'وصول آمن للمعارض' : 'Authorized Showroom Access'}
                </span>
                <h2 className="font-editorial-serif font-medium text-3xl sm:text-5xl leading-tight">
                  {isAr ? (
                    <span className="font-amiri">
                      تحكم فوري <span className="bronze-metallic-text">بشاشة معرضك.</span>
                    </span>
                  ) : (
                    <>
                      Enter Your <span className="italic bronze-metallic-text">Showroom Atelier.</span>
                    </>
                  )}
                </h2>
                <p className="text-sm text-[#F5F3EF]/80 leading-relaxed max-w-md">
                  {isAr
                    ? 'سجّل الدخول لتشغيل لوحة العرض المباشرة، أو أنشئ حساباً جديداً لتجربة مجانية لمدة ٧ أيام.'
                    : 'Sign in with your showroom credentials to launch your live display, or register for a complimentary 7-day trial.'}
                </p>

                {/* Quick Fill Demo Button */}
                <button
                  type="button"
                  onClick={() => {
                    setPortalTab('login');
                    setUsername('MODERN');
                    setPassword('MODERN123');
                    setLoginError('');
                  }}
                  className="w-full max-w-md surface-7d-espresso rounded-2xl p-4 flex items-center justify-between gap-3 transition-transform hover:scale-[1.01] cursor-pointer"
                >
                  <div className="flex items-center gap-3 text-left rtl:text-right">
                    <Sparkles className="w-4 h-4 text-[#C8AD88] shrink-0" />
                    <div>
                      <span className="block text-xs font-bold text-[#F5F3EF]">
                        {isAr ? 'تعبئة بيانات التجربة السريعة' : 'Fill Demo: MODERN / MODERN123'}
                      </span>
                      <span className="block text-[10px] text-[#C8AD88]">
                        Modern Jewellery House L.L.C.
                      </span>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 text-[#C8AD88] shrink-0 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <div className="text-[11px] text-[#B5A99E] font-mono">
                adnexsolution.online · Helpline +968 98675132
              </div>
            </div>

            {/* Right Dark Espresso Form Panel */}
            <div className="lg:col-span-7 bg-[#140D0B] text-[#F5F3EF] p-6 sm:p-10 lg:p-16 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 pb-5">
                <div className="inline-flex gap-1.5 rounded-full surface-7d-well p-1.5">
                  <button
                    type="button"
                    onClick={() => setPortalTab('login')}
                    className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      portalTab === 'login' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                    }`}
                  >
                    {isAr ? 'تسجيل الدخول' : 'Sign In'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPortalTab('register')}
                    className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      portalTab === 'register' ? 'pill-7d-recessed-active' : 'pill-7d-extruded'
                    }`}
                  >
                    {isAr ? 'حساب جديد' : 'Create Account'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClosePortal}
                  aria-label="Close Portal"
                  className="hidden lg:flex w-10 h-10 rounded-full pill-7d-extruded items-center justify-center text-[#F5F3EF] hover:text-[#DFC8A6] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-w-lg w-full mx-auto my-8">
                {portalTab === 'login' ? (
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                      <h3 className="font-editorial-serif text-3xl font-semibold text-[#F5F3EF]">
                        {isAr ? 'دخول المعرض والإدارة' : 'Showroom Sign In'}
                      </h3>
                      <p className="text-xs text-[#B5A99E] mt-1">
                        {isAr
                          ? 'أدخل اسم المستخدم وكلمة المرور للوصول إلى شاشة العرض.'
                          : 'Access your live TV signage board or Super Admin portal.'}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C8AD88]">
                        {isAr ? 'اسم المستخدم' : 'Username'}
                      </label>
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="MODERN"
                        className="w-full rounded-2xl surface-7d-well px-4 py-3 text-sm text-[#F5F3EF] placeholder:text-[#B5A99E]/45"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#C8AD88]">
                        {isAr ? 'كلمة المرور' : 'Password'}
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="MODERN123"
                          className="w-full rounded-2xl surface-7d-well px-4 py-3 ltr:pr-11 rtl:pl-11 text-sm text-[#F5F3EF] placeholder:text-[#B5A99E]/45"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute ltr:right-3.5 rtl:left-3.5 top-1/2 -translate-y-1/2 text-[#B5A99E] hover:text-[#DFC8A6] p-1 cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {loginError && (
                      <div className="p-3.5 rounded-2xl bg-rose-950/60 text-rose-200 text-xs font-semibold">
                        {loginError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-full py-3.5 px-6 btn-champagne-bronze text-xs font-extrabold uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تسجيل الدخول إلى الشاشة' : 'Sign In to Signage'}</span>
                    </button>

                    <div className="pt-4 flex items-center justify-between text-xs text-[#B5A99E]">
                      <span>{isAr ? 'ليس لديك حساب معرض؟' : 'Opening a new showroom?'}</span>
                      <button
                        type="button"
                        onClick={() => setPortalTab('register')}
                        className="font-bold text-[#DFC8A6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>{isAr ? 'أنشئ حساباً مجانياً' : 'Start 7-Day Free Trial'}</span>
                      </button>
                    </div>
                  </form>
                ) : regSuccessMsg ? (
                  <div className="surface-7d-obsidian rounded-3xl p-8 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-[#C8AD88] mx-auto" />
                    <h4 className="font-editorial-serif text-2xl font-semibold text-[#F5F3EF]">
                      Request Received
                    </h4>
                    <p className="text-sm text-[#B5A99E]">{regSuccessMsg}</p>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div>
                      <h3 className="font-editorial-serif text-3xl font-semibold text-[#F5F3EF]">
                        {isAr ? 'إنشاء حساب شاشة جديد' : 'Create Showroom Account'}
                      </h3>
                      <p className="text-xs text-[#B5A99E] mt-1">
                        {isAr ? 'تجربة مجانية ٧ أيام بدون بطاقة ائتمان' : '7-Day Free Trial · 0 OMR · Instant onboarding'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C8AD88] mb-1">
                          Shop Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Al Mas Jewellery LLC"
                          value={regForm.companyName}
                          onChange={(e) => setRegForm({ ...regForm, companyName: e.target.value })}
                          className="w-full rounded-2xl surface-7d-well px-3.5 py-2.5 text-xs text-[#F5F3EF]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C8AD88] mb-1">
                          Branch
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Muttrah Souq / Qurum"
                          value={regForm.branch}
                          onChange={(e) => setRegForm({ ...regForm, branch: e.target.value })}
                          className="w-full rounded-2xl surface-7d-well px-3.5 py-2.5 text-xs text-[#F5F3EF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C8AD88] mb-1">
                          Country
                        </label>
                        <select
                          value={regForm.country}
                          onChange={(e) => setRegForm({ ...regForm, country: e.target.value })}
                          className="w-full rounded-2xl surface-7d-well px-3.5 py-2.5 text-xs text-[#F5F3EF]"
                        >
                          {COUNTRIES.map((c) => (
                            <option
                              key={c.code}
                              value={c.name}
                              className="bg-[#140D0B] text-[#F5F3EF]"
                            >
                              {c.flag} {c.name} ({c.currency})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C8AD88] mb-1">
                          Mobile / WhatsApp
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="+968 9867 5132"
                          value={regForm.phone}
                          onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                          className="w-full rounded-2xl surface-7d-well px-3.5 py-2.5 text-xs text-[#F5F3EF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C8AD88] mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="showroom@domain.com"
                          value={regForm.email}
                          onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                          className="w-full rounded-2xl surface-7d-well px-3.5 py-2.5 text-xs text-[#F5F3EF]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C8AD88] mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <input
                            type={showRegPassword ? 'text' : 'password'}
                            required
                            placeholder="Create password"
                            value={regForm.password}
                            onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                            className="w-full rounded-2xl surface-7d-well px-3.5 py-2.5 pr-9 text-xs text-[#F5F3EF]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowRegPassword(!showRegPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B5A99E] hover:text-[#DFC8A6] cursor-pointer"
                          >
                            {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-champagne-bronze rounded-full py-3.5 px-6 text-xs font-extrabold uppercase tracking-[0.18em] cursor-pointer"
                    >
                      {isAr ? 'ابدأ التجربة المجانية ٧ أيام' : 'Start 7-Day Free Trial'}
                    </button>
                  </form>
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#B5A99E] pt-4">
                <span>ADNEX Solution · Oman</span>
                <button
                  type="button"
                  onClick={() => {
                    onClosePortal();
                    onLaunchLiveSignage(activeTheme.id);
                  }}
                  className="font-bold text-[#DFC8A6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>{isAr ? 'معاينة شاشة التلفزيون مباشرة' : 'Launch Fullscreen TV Signage'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
