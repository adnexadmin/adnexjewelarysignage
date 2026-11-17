import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  Tv, 
  CheckCircle2, 
  HelpCircle, 
  Send, 
  PhoneCall, 
  MessageSquare, 
  ArrowRight, 
  UserPlus, 
  Lock, 
  Sparkles, 
  Award, 
  ExternalLink, 
  Instagram, 
  Mail, 
  Globe, 
  DollarSign, 
  Check, 
  Zap,
  Play,
  Pause,
  Maximize2,
  Eye,
  EyeOff,
  Smartphone,
  RotateCw,
  Monitor,
  Coins,
  TrendingUp,
  Activity,
  Volume2,
  VolumeX,
  Music,
  Image as ImageIcon,
  LineChart,
  Palette,
  Moon,
  Sun,
  Crown,
  Gem,
  Languages
} from 'lucide-react';
import { UserAccount, HelplineQuery, AppState } from '../types';
import { COUNTRIES } from './SaaSHeader';
import appLogoImg from '../assets/images/app_gold_logo_1788750516306.jpg';

interface SaaSLandingPageProps {
  appState: AppState;
  selectedCountry: string;
  selectedLang?: string;
  onLoginSuccess: (role: 'superadmin' | 'user', username: string, userAccount?: UserAccount) => void;
  onLaunchLiveSignage: () => void;
}

interface CountryFX {
  code: string;
  flag: string;
  name: string;
  currency: string;
  symbol: string;
  symbolAr: string;
  factorToUsd: number;
  decimals: number;
}

const LANDING_I18N: Record<string, Record<string, string>> = {
  en: {
    heroBadge: "ADNEX JEWELRY SIGNAGE",
    heroTitle: "Smart Digital Signage & Live Gold Rate Automation",
    heroSubtitle: "The ultimate multi-language cloud platform for modern jewellery showrooms, bullion centers, and retail stores across",
    portalTitle: "User & Admin Portal",
    sslEncrypted: "SSL Encrypted",
    fillDemoBtn: "Fill Demo Credentials:",
    usernameLabel: "Username",
    usernamePlaceholder: "Username (default: modern)",
    passwordLabel: "Password",
    passwordPlaceholder: "Password (default: Modern123)",
    loginBtn: "Login to Signage Account",
    noAccount: "Don't have a registered account yet?",
    createAccountBtn: "Create New Account",
    helplineTitle: "Adnex Admin Helpline & Instant Assistance",
    whatsappAdmin: "WhatsApp Admin",
    directCall: "Direct Call",
    sendQueryTitle: "Send Query Directly to Super Admin",
    namePlaceholder: "Your Name",
    phonePlaceholder: "Phone / WhatsApp",
    msgPlaceholder: "How can Adnex Admin assist your showroom today?",
    submitInquiryBtn: "Submit Inquiry to Admin",
    querySentSuccess: "Thank you! Your message has been routed to Adnex Admin. We will reach out shortly.",
    testbedBadge: "Interactive Display Testbed",
    previewTitle: "Live Preview: Modern Jewellery Signage Display",
    previewSubtitle: "Experience the actual live display running in real-time. Test live ticker, custom surah recitation, pricing calculations, and themes.",
    landscapeTipTitle: "TV Signage & Mobile Landscape Tip",
    landscapeTipBody: "This digital signage app is specifically built and optimized for large TV screens. If you are viewing this on a mobile phone or tablet, please rotate your screen horizontally (landscape mode) to get the proper full-screen experience and correct visibility of the display.",
    displayStreamText: "Display Live Stream",
    launchFullscreenBtn: "Launch Fullscreen Signage",
    demoBoardTitle: "Adnex Gold Signage",
    demoBoardSub: "Live Gold Rate Display System",
    demoBoardBadge: "Demo Board",
    liveApiSynced: "LIVE API SYNCED",
    weightUnitsLabel: "Weight Units:",
    autoLangLabel: "Auto Lang:",
    gold24: "24K Gold",
    gold22: "22K Gold",
    gold21: "21K Gold",
    gold18: "18K Gold",
    surahTitle: "Surah Ar-Rahman",
    audioQuranBadge: "Audio Quran",
    audioQuranSub: "Blessed Recitation - Adnex Gold Signage",
    clickToListen: "Click Play Icon to Listen",
    unitBreakdownTitle: "Complete Unit Breakdown",
    liveRatesMatrix: "Live Rates Matrix",
    gram: "Gram",
    tola: "Tola",
    ounce: "Ounce",
    kg: "KG",
    showcaseTitle: "Jewellery Showcase Photo",
    itemCode: "Item Code:",
    graphTitle: "24h Gold Price Graph",
    marketStart: "00:00 Market",
    marketMidday: "12:00 Midday",
    nowLive: "Now Live",
    displayThemeLabel: "Display Theme:",
    makingChargeLabel: "Making Charge:",
    autoUpdateLabel: "Auto-Update Interval:",
    liveTick: "Live Tick",
    activeThemeLabel: "Active Theme:",
    openInteractiveBtn: "Open Interactive Live Signage",
    pricingBadge: "Transparent SaaS Pricing",
    pricingTitle: "Simple, All-Inclusive Subscription",
    pricingSubtitle: "Start with a zero-risk 1-week free trial. Upgrade anytime for uninterrupted multi-screen cloud display.",
    freeTrialTitle: "1-Week Free Trial",
    freeTrialSubtitle: "Full access for new showroom accounts",
    freeTrialPrice: "$0 Free",
    freeTrialDuration: "7 Days",
    freeTrialNote: "No credit card required for verification",
    trialFeature1: "Full live gold rate auto-sync",
    trialFeature2: "Multi-country rates & custom purities",
    trialFeature3: "High-resolution slideshow & Quran player",
    startTrialBtn: "Start 7-Day Free Trial",
    subTitle: "Monthly Subscription",
    subSubtitle: "Unrestricted cloud digital signage license",
    mostPopular: "Most Popular",
    subAdaptedFor: "Adapted for",
    subBaseNote: "(20 OMR / $52 USD base)",
    subFeature1: "Unlimited Smart TV display screens",
    subFeature2: "Direct settings access panel (No password lock)",
    subFeature3: "24/7 Priority Adnex Admin WhatsApp support",
    subFeature4: "Instant 7-day CSV gold price data exports",
    subscribeBtn: "Subscribe Now",
    companyTitle: "ADNEX Solution",
    companyDesc: "Leading provider of automated digital signage software, gold rate broadcast systems, and smart TV visual engines.",
    domainLabel: "Domain:",
    contactDomainHeader: "Contact & Domain",
    whatsappSocialHeader: "WhatsApp & Social",
    regionalHeader: "Active Regional Coverage",
    regionalDesc: "Serving top jewellery houses across Oman, UAE, Saudi Arabia, Kuwait, Qatar, Bahrain, India, Turkey, Egypt, Jordan, Malaysia, Singapore, Sri Lanka, Pakistan, Bangladesh, Nepal, USA, UK, Europe, Australia, and global markets.",
    rightsReserved: "All Rights Reserved.",
    supportLabel: "Support:",
    launchEngineBtn: "Launch Signage Engine",
    modalTitle: "Create New Signage Account",
    modalSubtitle: "Routes to Super Admin for verification & trial activation",
    compNameLabel: "Company / Shop Name",
    compNamePlaceholder: "e.g., Al Mas Gold LLC",
    contactPersonLabel: "Contact Person",
    contactPersonPlaceholder: "e.g., Salim Al Mamari",
    emailLabel: "Email Address",
    phoneLabel: "Phone / WhatsApp",
    countryLabel: "Country",
    desiredUsernameLabel: "Desired Username",
    accountPasswordLabel: "Account Password",
    cancelBtn: "Cancel",
    submitAdminBtn: "Submit for Admin Verification"
  },
  ar: {
    heroBadge: "أدنيكس لافتات المجوهرات",
    heroTitle: "اللافتات الرقمية الذكية وأتمتة أسعار الذهب المباشرة",
    heroSubtitle: "المنصة السحابية المتكاملة لمعارض المجوهرات الحديثة ومراكز السبائك والمتاجر في",
    portalTitle: "بوابة المستخدم والإدارة",
    sslEncrypted: "مشفر بنظام SSL",
    fillDemoBtn: "تعبئة بيانات التجربة:",
    usernameLabel: "اسم المستخدم",
    usernamePlaceholder: "اسم المستخدم (الافتراضي: modern)",
    passwordLabel: "كلمة المرور",
    passwordPlaceholder: "كلمة المرور (الافتراضي: Modern123)",
    loginBtn: "تسجيل الدخول إلى حساب الشاشة",
    noAccount: "ليس لديك حساب مسجل بعد؟",
    createAccountBtn: "إنشاء حساب جديد",
    helplineTitle: "خط المساعدة والدعم المباشر لأدنيكس",
    whatsappAdmin: "واتساب الإدارة",
    directCall: "اتصال مباشر",
    sendQueryTitle: "إرسال استفسار مباشرة إلى الإدارة",
    namePlaceholder: "الاسم الكريم",
    phonePlaceholder: "رقم الهاتف / الواتساب",
    msgPlaceholder: "كيف يمكن لإدارة أدنيكس مساعدتكم اليوم؟",
    submitInquiryBtn: "إرسال الاستفسار للإدارة",
    querySentSuccess: "شكراً لك! تم إرسال رسالتك إلى إدارة أدنيكس وسنتواصل معك قريباً.",
    testbedBadge: "منصة اختبار العرض التفاعلي",
    previewTitle: "معاينة مباشرة: شاشة العرض الرقمية للمجوهرات",
    previewSubtitle: "تجربة العرض المباشر في الوقت الفعلي. اختبر شريط الأخبار والتلاوة المباركة وحسابات الأسعار والمظاهر.",
    landscapeTipTitle: "تنبيه شاشات التلفزيون والوضع الأفقي للهاتف",
    landscapeTipBody: "تم تصميم هذا التطبيق خصيصاً لشاشات التلفزيون الكبيرة. إذا كنت تعرضه على هاتف أو لوحة ذكية، يرجى تدوير الشاشة أفقياً للحصول على تجربة كاملة ورؤية صحيحة.",
    displayStreamText: "البث المباشر للشاشة",
    launchFullscreenBtn: "تشغيل الشاشة بملء الشاشة",
    demoBoardTitle: "أدنيكس لافتات الذهب",
    demoBoardSub: "نظام عرض أسعار الذهب المباشر",
    demoBoardBadge: "لوحة تجريبية",
    liveApiSynced: "متصل بالأسعار المباشرة",
    weightUnitsLabel: "وحدات الوزن:",
    autoLangLabel: "تدوير اللغة:",
    gold24: "ذهب عيار 24",
    gold22: "ذهب عيار 22",
    gold21: "ذهب عيار 21",
    gold18: "ذهب عيار 18",
    surahTitle: "سورة الرحمن",
    audioQuranBadge: "القرآن الصوتي",
    audioQuranSub: "تلاوة مباركة - أدنيكس للافتات الذهب",
    clickToListen: "اضغط زر التشغيل للاستماع",
    unitBreakdownTitle: "تفصيل كافة وحدات الوزن",
    liveRatesMatrix: "مصفوفة الأسعار المباشرة",
    gram: "غرام",
    tola: "تولة",
    ounce: "أونصة",
    kg: "كيلوغرام",
    showcaseTitle: "معرض صور المجوهرات",
    itemCode: "رمز المنتج:",
    graphTitle: "رسم بياني لأسعار الذهب خلال 24 ساعة",
    marketStart: "00:00 افتتاح السوق",
    marketMidday: "12:00 منتصف النهار",
    nowLive: "مباشر الآن",
    displayThemeLabel: "ثيم العرض:",
    makingChargeLabel: "أجرة المصنعية:",
    autoUpdateLabel: "فترة التحديث التلقائي:",
    liveTick: "مباشر مستمر",
    activeThemeLabel: "المظهر النشط:",
    openInteractiveBtn: "فتح شاشة العرض التفاعلية المباشرة",
    pricingBadge: "أسعار اشتراك شفافة",
    pricingTitle: "اشتراك بسيط وشامل",
    pricingSubtitle: "ابدأ بتجربة مجانية لمدة أسبوع بدون مخاطرة. يمكنك الترقية في أي وقت للعرض السحابي المستمر.",
    freeTrialTitle: "تجربة مجانية لمدة أسبوع",
    freeTrialSubtitle: "صلاحية كاملة للحسابات الجديدة",
    freeTrialPrice: "مجاناً $0",
    freeTrialDuration: "7 أيام",
    freeTrialNote: "لا تتطلب بطاقة ائتمان للتحقق",
    trialFeature1: "تحديث تلقائي كامل لأسعار الذهب المباشرة",
    trialFeature2: "أسعار لعدة دول وعيارات مخصصة",
    trialFeature3: "عرض صور عالي الدقة ومشغل قرآن",
    startTrialBtn: "ابدأ التجربة المجانية 7 أيام",
    subTitle: "الاشتراك الشهري",
    subSubtitle: "ترخيص مفتوح للافتات السحابية الرقمية",
    mostPopular: "الأكثر طلباً",
    subAdaptedFor: "مخصص لـ",
    subBaseNote: "(20 ريال عماني / 52 دولار قاعدة)",
    subFeature1: "شاشات عرض تلفزيونية ذكية غير محدودة",
    subFeature2: "لوحة تحكم مباشرة في الإعدادات",
    subFeature3: "دعم مباشر 24/7 عبر واتساب الإدارة",
    subFeature4: "تصدير بيانات الأسعار بصيغة CSV",
    subscribeBtn: "اشترك الآن",
    companyTitle: "حلول أدنيكس",
    companyDesc: "الرائد في تقديم برامج اللافتات الرقمية المؤتمتة وأنظمة بث أسعار الذهب وشاشات التلفزيون الذكية.",
    domainLabel: "النطاق:",
    contactDomainHeader: "التواصل والنطاق",
    whatsappSocialHeader: "الواتساب والتواصل الاجتماعي",
    regionalHeader: "التغطية الإقليمية النشطة",
    regionalDesc: "نخدم كبرى دور المجوهرات في عمان، الإمارات، السعودية، الكويت، قطر، البحرين، الهند، تركيا، مصر، الأردن، ماليزيا، سنغافورة، ومختلف دول العالم.",
    rightsReserved: "جميع الحقوق محفوظة.",
    supportLabel: "الدعم:",
    launchEngineBtn: "تشغيل محرك الشاشة",
    modalTitle: "إنشاء حساب شاشة جديد",
    modalSubtitle: "يتم إرساله للمشرف للتحقق وتفعيل التجربة",
    compNameLabel: "اسم الشركة / المحل",
    compNamePlaceholder: "مثال: مجوهرات الماس ش.م.م",
    contactPersonLabel: "الشخص المسؤول",
    contactPersonPlaceholder: "مثال: سالم المعمري",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "الهاتف / الواتساب",
    countryLabel: "الدولة",
    desiredUsernameLabel: "اسم المستخدم المطلوب",
    accountPasswordLabel: "كلمة مرور الحساب",
    cancelBtn: "إلغاء",
    submitAdminBtn: "إرسال للتحقق من قبل المشرف"
  }
};

const COUNTRY_FX_MAP: Record<string, CountryFX> = {
  'Oman': { code: 'OM', flag: '🇴🇲', name: 'Oman', currency: 'OMR', symbol: 'OMR', symbolAr: 'ر.ع.', factorToUsd: 0.3845, decimals: 3 },
  'UAE': { code: 'AE', flag: '🇦🇪', name: 'UAE', currency: 'AED', symbol: 'AED', symbolAr: 'د.إ', factorToUsd: 3.6725, decimals: 2 },
  'Saudi Arabia': { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', currency: 'SAR', symbol: 'SAR', symbolAr: 'ر.س', factorToUsd: 3.75, decimals: 2 },
  'Kuwait': { code: 'KW', flag: '🇰🇼', name: 'Kuwait', currency: 'KWD', symbol: 'KWD', symbolAr: 'د.ك', factorToUsd: 0.307, decimals: 3 },
  'Qatar': { code: 'QA', flag: '🇶🇦', name: 'Qatar', currency: 'QAR', symbol: 'QAR', symbolAr: 'ر.ق', factorToUsd: 3.64, decimals: 2 },
  'Bahrain': { code: 'BH', flag: '🇧🇭', name: 'Bahrain', currency: 'BHD', symbol: 'BHD', symbolAr: 'د.ب', factorToUsd: 0.376, decimals: 3 },
  'India': { code: 'IN', flag: '🇮🇳', name: 'India', currency: 'INR', symbol: '₹', symbolAr: '₹', factorToUsd: 83.50, decimals: 2 },
  'Pakistan': { code: 'PK', flag: '🇵🇰', name: 'Pakistan', currency: 'PKR', symbol: 'Rs', symbolAr: 'ر.ب', factorToUsd: 278.50, decimals: 2 },
  'Bangladesh': { code: 'BD', flag: '🇧🇩', name: 'Bangladesh', currency: 'BDT', symbol: '৳', symbolAr: '৳', factorToUsd: 117.20, decimals: 2 },
  'Indonesia': { code: 'ID', flag: '🇮🇩', name: 'Indonesia', currency: 'IDR', symbol: 'Rp', symbolAr: 'ر.ب', factorToUsd: 16250.0, decimals: 0 },
  'Sri Lanka': { code: 'LK', flag: '🇱🇰', name: 'Sri Lanka', currency: 'LKR', symbol: 'Rs', symbolAr: 'ر.س', factorToUsd: 302.50, decimals: 2 },
  'Nepal': { code: 'NP', flag: '🇳🇵', name: 'Nepal', currency: 'NPR', symbol: 'Rs', symbolAr: 'ر.ن', factorToUsd: 133.50, decimals: 2 },
  'Philippines': { code: 'PH', flag: '🇵🇭', name: 'Philippines', currency: 'PHP', symbol: '₱', symbolAr: '₱', factorToUsd: 58.50, decimals: 2 },
  'Vietnam': { code: 'VN', flag: '🇻🇳', name: 'Vietnam', currency: 'VND', symbol: '₫', symbolAr: '₫', factorToUsd: 25450.0, decimals: 0 },
  'Malaysia': { code: 'MY', flag: '🇲🇾', name: 'Malaysia', currency: 'MYR', symbol: 'RM', symbolAr: 'ر.م', factorToUsd: 4.71, decimals: 2 },
  'Singapore': { code: 'SG', flag: '🇸🇬', name: 'Singapore', currency: 'SGD', symbol: 'S$', symbolAr: 'S$', factorToUsd: 1.34, decimals: 2 },
  'Turkey': { code: 'TR', flag: '🇹🇷', name: 'Turkey', currency: 'TRY', symbol: '₺', symbolAr: '₺', factorToUsd: 32.50, decimals: 2 },
  'Egypt': { code: 'EG', flag: '🇪🇬', name: 'Egypt', currency: 'EGP', symbol: 'E£', symbolAr: 'ج.م', factorToUsd: 48.20, decimals: 2 },
  'Jordan': { code: 'JO', flag: '🇯🇴', name: 'Jordan', currency: 'JOD', symbol: 'JD', symbolAr: 'د.أ', factorToUsd: 0.709, decimals: 3 },
  'Thailand': { code: 'TH', flag: '🇹🇭', name: 'Thailand', currency: 'THB', symbol: '฿', symbolAr: '฿', factorToUsd: 36.50, decimals: 2 },
  'Maldives': { code: 'MV', flag: '🇲🇻', name: 'Maldives', currency: 'MVR', symbol: 'Rf', symbolAr: 'ر.ف', factorToUsd: 15.40, decimals: 2 },
  'Kenya': { code: 'KE', flag: '🇰🇪', name: 'Kenya', currency: 'KES', symbol: 'KSh', symbolAr: 'ش.ك', factorToUsd: 129.00, decimals: 2 },
  'United States': { code: 'US', flag: '🇺🇸', name: 'United States', currency: 'USD', symbol: '$', symbolAr: '$', factorToUsd: 1.0, decimals: 2 },
  'USA': { code: 'US', flag: '🇺🇸', name: 'United States', currency: 'USD', symbol: '$', symbolAr: '$', factorToUsd: 1.0, decimals: 2 },
  'United Kingdom': { code: 'GB', flag: '🇬🇧', name: 'United Kingdom', currency: 'GBP', symbol: '£', symbolAr: '£', factorToUsd: 0.785, decimals: 2 },
  'Canada': { code: 'CA', flag: '🇨🇦', name: 'Canada', currency: 'CAD', symbol: 'CA$', symbolAr: 'CA$', factorToUsd: 1.36, decimals: 2 },
  'Australia': { code: 'AU', flag: '🇦🇺', name: 'Australia', currency: 'AUD', symbol: 'AU$', symbolAr: 'AU$', factorToUsd: 1.51, decimals: 2 },
  'Germany': { code: 'DE', flag: '🇩🇪', name: 'Germany', currency: 'EUR', symbol: '€', symbolAr: '€', factorToUsd: 0.92, decimals: 2 },
  'France': { code: 'FR', flag: '🇫🇷', name: 'France', currency: 'EUR', symbol: '€', symbolAr: '€', factorToUsd: 0.92, decimals: 2 },
  'Switzerland': { code: 'CH', flag: '🇨🇭', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', symbolAr: 'فرنك', factorToUsd: 0.89, decimals: 2 },
  'South Africa': { code: 'ZA', flag: '🇿🇦', name: 'South Africa', currency: 'ZAR', symbol: 'R', symbolAr: 'ر.ج', factorToUsd: 18.20, decimals: 2 },
};

export function SaaSLandingPage({
  appState,
  selectedCountry,
  selectedLang,
  onLoginSuccess,
  onLaunchLiveSignage
}: SaaSLandingPageProps) {
  // Parallax Scroll Y State
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active language helper
  const activeLang = selectedLang || 'en';
  const isAr = activeLang === 'ar';

  const t = (key: string): string => {
    const dict = LANDING_I18N[activeLang] || LANDING_I18N['en'];
    return dict[key] || LANDING_I18N['en'][key] || key;
  };

  // Demo Signage Board Unit Selector, Theme & Auto Language State
  const [demoUnit, setDemoUnit] = useState<'Gram' | 'Tola' | 'Ounce' | 'KG'>('Gram');
  const [demoTheme, setDemoTheme] = useState<'gold' | 'dark' | 'emerald' | 'rose' | 'sapphire'>('gold');
  const [demoLang, setDemoLang] = useState<'en' | 'ar'>('en');
  const [isAutoLangActive, setIsAutoLangActive] = useState<boolean>(false);

  // Sync demoLang with selectedLang unless auto-lang is active
  useEffect(() => {
    if (!isAutoLangActive && selectedLang) {
      setDemoLang(selectedLang === 'ar' ? 'ar' : 'en');
    }
  }, [selectedLang, isAutoLangActive]);

  // Auto-rotate language continuously every 4 seconds when enabled
  useEffect(() => {
    if (!isAutoLangActive) return;

    const interval = setInterval(() => {
      setDemoLang(prev => (prev === 'en' ? 'ar' : 'en'));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoLangActive]);

  const DEMO_THEME_CONFIGS = {
    gold: {
      name: 'Royal Gold',
      boardBg: 'bg-gradient-to-br from-[#181003]/95 via-[#231705]/95 to-[#181003]/95 border-gold-400/50',
      badge: 'bg-gold-500/20 text-gold-300 border-gold-400/40',
      cardBg: 'from-[#2a1d06] to-[#181002] border-gold-400/40',
      accentText: 'text-gold-200'
    },
    dark: {
      name: 'Dark Obsidian',
      boardBg: 'bg-gradient-to-br from-[#0b0f19]/95 via-[#111827]/95 to-[#0b0f19]/95 border-slate-500/50',
      badge: 'bg-slate-700/40 text-slate-200 border-slate-500/40',
      cardBg: 'from-[#1e293b] to-[#0f172a] border-slate-600/40',
      accentText: 'text-slate-100'
    },
    emerald: {
      name: 'Emerald Royal',
      boardBg: 'bg-gradient-to-br from-[#032018]/95 via-[#062d22]/95 to-[#032018]/95 border-emerald-500/50',
      badge: 'bg-emerald-900/40 text-emerald-200 border-emerald-500/40',
      cardBg: 'from-[#064e3b] to-[#022c22] border-emerald-500/40',
      accentText: 'text-emerald-100'
    },
    rose: {
      name: 'Rose Luxury',
      boardBg: 'bg-gradient-to-br from-[#270a13]/95 via-[#380e1b]/95 to-[#270a13]/95 border-rose-500/50',
      badge: 'bg-rose-900/40 text-rose-200 border-rose-500/40',
      cardBg: 'from-[#881337] to-[#4c0519] border-rose-500/40',
      accentText: 'text-rose-100'
    },
    sapphire: {
      name: 'Sapphire Blue',
      boardBg: 'bg-gradient-to-br from-[#071329]/95 via-[#0e2142]/95 to-[#071329]/95 border-blue-500/50',
      badge: 'bg-blue-900/40 text-blue-200 border-blue-500/40',
      cardBg: 'from-[#1e3a8a] to-[#0f172a] border-blue-500/40',
      accentText: 'text-blue-100'
    }
  };

  // Quran Audio & Photo Banner State for Demo Board
  const [isQuranPlaying, setIsQuranPlaying] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const quranAudioRef = useRef<HTMLAudioElement | null>(null);

  const toggleQuranAudio = () => {
    if (!quranAudioRef.current) {
      const audio = new Audio('https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/55.mp3');
      audio.loop = true;
      audio.onended = () => setIsQuranPlaying(false);
      audio.onerror = () => {
        // Fallback CDN if primary has issues
        audio.src = 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/55.mp3';
      };
      quranAudioRef.current = audio;
    }

    if (isQuranPlaying) {
      quranAudioRef.current.pause();
      setIsQuranPlaying(false);
    } else {
      quranAudioRef.current.play().then(() => {
        setIsQuranPlaying(true);
      }).catch(err => {
        console.warn("Audio play error:", err);
        // Fallback toggle state if browser policy requires user gesture
        setIsQuranPlaying(true);
      });
    }
  };

  useEffect(() => {
    return () => {
      if (quranAudioRef.current) {
        quranAudioRef.current.pause();
        quranAudioRef.current = null;
      }
    };
  }, []);

  const JEWELRY_PHOTOS = [
    { title: '24K Royal Gold Necklace Collection', code: 'GN-9901', url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80' },
    { title: '22K Traditional Bridal Bangles', code: 'GB-8820', url: 'https://images.unsplash.com/photo-1611591475179-883a992e59df?auto=format&fit=crop&w=600&q=80' },
    { title: '21K Luxury Diamond & Gold Ring', code: 'GR-7734', url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80' }
  ];

  useEffect(() => {
    const photoTimer = setInterval(() => {
      setActivePhotoIndex(prev => (prev + 1) % JEWELRY_PHOTOS.length);
    }, 4000);
    return () => clearInterval(photoTimer);
  }, []);

  // Dynamic FX lookup for active selected country (defaults to Oman)
  const activeFx = COUNTRY_FX_MAP[selectedCountry] || COUNTRY_FX_MAP['Oman'];

  // Base live pricing calculations
  const spotOunceUsd = appState.ouncePrice || 2450.00;
  const usdGram24 = spotOunceUsd / 31.1034768;
  const base24_gram = usdGram24 * activeFx.factorToUsd;
  const base22_gram = base24_gram * (22 / 24);
  const base21_gram = base24_gram * (21 / 24);
  const base18_gram = base24_gram * (18 / 24);

  const getUnitMultiplier = (u: 'Gram' | 'Tola' | 'Ounce' | 'KG') => {
    if (u === 'Tola') return 11.6638038;
    if (u === 'Ounce') return 31.1034768;
    if (u === 'KG') return 1000;
    return 1;
  };

  const unitMult = getUnitMultiplier(demoUnit);

  const formatRate = (val: number, decimals: number) => {
    return (val * unitMult).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  };

  const r24 = formatRate(base24_gram, activeFx.decimals);
  const r22 = formatRate(base22_gram, activeFx.decimals);
  const r21 = formatRate(base21_gram, activeFx.decimals);
  const r18 = formatRate(base18_gram, activeFx.decimals);

  const calcUnitRate = (gramBase: number, unit: 'Gram' | 'Tola' | 'Ounce' | 'KG', decimals: number) => {
    const mult = getUnitMultiplier(unit);
    return (gramBase * mult).toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  };

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Register Modal state
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regForm, setRegForm] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: selectedCountry || 'Oman',
    username: '',
    password: ''
  });
  const [regSuccessMsg, setRegSuccessMsg] = useState('');

  // Helpline Query state
  const [queryName, setQueryName] = useState('');
  const [queryContact, setQueryContact] = useState('');
  const [queryMsg, setQueryMsg] = useState('');
  const [querySentMsg, setQuerySentMsg] = useState('');

  // Handle Login Submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Super Admin Credentials
    if (username.trim().toLowerCase() === 'admin adnex' && password.trim() === 'adnex123') {
      onLoginSuccess('superadmin', 'admin adnex');
      return;
    }

    // Modern Jewellery Hardcoded Demo Credentials
    if (
      (username.trim().toLowerCase() === 'modern' || username.trim().toLowerCase() === 'modern jewellery') && 
      password === 'Modern123'
    ) {
      onLoginSuccess('user', 'Modern Jewellery');
      return;
    }

    // Standard User Login Check from stored user accounts
    const storedUsers: UserAccount[] = JSON.parse(localStorage.getItem('adnex_saas_users') || '[]');
    const matchedUser = storedUsers.find(
      u => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    );

    if (matchedUser) {
      if (matchedUser.status === 'pending') {
        setLoginError('Your account is currently pending verification by Super Admin.');
        return;
      }
      if (matchedUser.status === 'rejected') {
        setLoginError('Your account request was declined. Please contact support.');
        return;
      }
      onLoginSuccess('user', matchedUser.username, matchedUser);
    } else if (username.trim() === 'admin' && password === appState.adminPass) {
      // Legacy demo user
      onLoginSuccess('user', 'admin');
    } else {
      setLoginError('Invalid username or password. (Try Super Admin: admin adnex / adnex123)');
    }
  };

  // Handle Registration Submission
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: UserAccount = {
      id: 'usr_' + Date.now(),
      companyName: regForm.companyName,
      contactName: regForm.contactName,
      email: regForm.email,
      phone: regForm.phone,
      country: regForm.country,
      username: regForm.username,
      password: regForm.password,
      status: 'pending',
      createdAt: new Date().toISOString(),
      plan: 'trial',
      shopNameLocked: false,
      shopNameEditCount: 0
    };

    const existingPending: UserAccount[] = JSON.parse(localStorage.getItem('adnex_saas_pending_accounts') || '[]');
    existingPending.push(newReq);
    localStorage.setItem('adnex_saas_pending_accounts', JSON.stringify(existingPending));

    setRegSuccessMsg('Registration submitted successfully! Your account is now in Super Admin verification queue.');
    setTimeout(() => {
      setIsRegisterOpen(false);
      setRegSuccessMsg('');
      setRegForm({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        country: selectedCountry || 'Oman',
        username: '',
        password: ''
      });
    }, 3000);
  };

  // Handle Helpline Query Submission
  const handleSendQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryMsg.trim()) return;

    const newQuery: HelplineQuery = {
      id: 'q_' + Date.now(),
      name: queryName || 'Guest Visitor',
      contactInfo: queryContact || 'Not provided',
      message: queryMsg,
      createdAt: new Date().toISOString(),
      status: 'unread'
    };

    const existingQueries: HelplineQuery[] = JSON.parse(localStorage.getItem('adnex_saas_helpline_queries') || '[]');
    existingQueries.push(newQuery);
    localStorage.setItem('adnex_saas_helpline_queries', JSON.stringify(existingQueries));

    setQuerySentMsg('Thank you! Your message has been routed to Adnex Admin. We will reach out shortly.');
    setQueryName('');
    setQueryContact('');
    setQueryMsg('');
    setTimeout(() => setQuerySentMsg(''), 5000);
  };

  // Calculate local pricing according to country
  const countryObj = COUNTRIES.find(c => c.name === selectedCountry) || COUNTRIES[0];
  const getLocalPrice = () => {
    switch(countryObj.code) {
      case 'OM': return '20 OMR / month';
      case 'AE': return '190 AED / month';
      case 'SA': return '195 SAR / month';
      case 'KW': return '16 KWD / month';
      case 'QA': return '189 QAR / month';
      case 'BH': return '19.5 BHD / month';
      case 'IN': return '₹4,350 / month';
      case 'SG': return 'S$70 / month';
      case 'GB': return '£40 / month';
      default: return '20 OMR ($52 USD) / month';
    }
  };

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen bg-gradient-to-b from-[#3a2707] via-[#4d350b] via-[#3a2808] to-[#241703] text-gold-100 flex flex-col font-sans selection:bg-gold-400 selection:text-black relative overflow-x-hidden">
      
      {/* RICH GOLDEN JEWELRY ORNAMENTS PARALLAX BACKGROUND */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen"
        style={{
          transform: `translateY(${scrollY * 0.35}px)`,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='220' height='220' viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3C!-- Golden Ornament Necklace & Filigree Motif --%3E%3Cpath d='M110,15 C122,45 150,55 180,55 C150,85 160,110 110,110 C60,110 70,85 40,55 C70,55 98,45 110,15 Z' fill='none' stroke='%23fce38a' stroke-width='1.5' opacity='0.65'/%3E%3Cpath d='M110,205 C122,175 150,165 180,165 C150,135 160,110 110,110 C60,110 70,135 40,165 C70,165 98,175 110,205 Z' fill='none' stroke='%23fce38a' stroke-width='1.5' opacity='0.65'/%3E%3C!-- Golden Stars --%3E%3Ccircle cx='110' cy='110' r='18' fill='none' stroke='%23ffe89e' stroke-width='2' opacity='0.7'/%3E%3Cpolygon points='110,92 116,104 128,110 116,116 110,128 104,116 92,110 104,104' fill='%23ffd700' opacity='0.85'/%3E%3C!-- Crown Filigree side arcs --%3E%3Cpath d='M15,110 C45,122 55,150 55,180 C85,150 110,160 110,110 C110,60 85,70 55,40 C55,70 45,98 15,110 Z' fill='none' stroke='%23fce38a' stroke-width='1.2' opacity='0.5'/%3E%3Cpath d='M205,110 C175,122 165,150 165,180 C135,150 110,160 110,110 C110,60 135,70 165,40 C165,70 175,98 205,110 Z' fill='none' stroke='%23fce38a' stroke-width='1.2' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '220px 220px'
        }}
      />

      {/* HERO & AUTHENTICATION SECTION */}
      <section className="relative pt-10 pb-16 px-4 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center text-center z-10">
        {/* Glow backdrop */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-amber-400/30 via-gold-300/25 to-amber-500/30 blur-[160px] rounded-full pointer-events-none" />

        {/* HERO LOGO EMBLEM - Clean & Polished Gold Medallion */}
        <div className="relative mb-10 group z-10">
          {/* Outer Shimmering Glowing Ring */}
          <div className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full bg-gradient-to-tr from-gold-100 via-amber-300 via-yellow-400 to-amber-600 p-1.5 sm:p-2 shadow-[0_0_80px_rgba(255,215,0,0.65)] transition-all duration-300 group-hover:scale-105 relative">
            <div className="w-full h-full bg-[#1c1203] rounded-full overflow-hidden flex items-center justify-center p-1 border border-gold-300/70 shadow-[inset_0_0_25px_rgba(255,215,0,0.3)]">
              <img 
                src={appLogoImg} 
                alt="Adnex Jewellery Signage by ADNEX Solution" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Prominent Golden Badge */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-100 via-amber-300 via-gold-400 to-amber-500 text-black text-xs sm:text-sm font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.6)] whitespace-nowrap border-2 border-amber-900/60 font-serif">
            {t('heroBadge')}
          </div>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white max-w-4xl leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
          {t('heroTitle')}
        </h1>
        <p className="text-gold-200 text-sm sm:text-base max-w-2xl mt-4 font-semibold leading-relaxed drop-shadow-sm">
          {t('heroSubtitle')} <strong className="text-gold-300 font-bold underline decoration-gold-400/60">{selectedCountry}</strong>.
        </p>

        {/* AUTHENTICATION AREA */}
        <div className="mt-8 w-full max-w-md bg-gradient-to-b from-[#3d2a0a]/95 via-[#4a340f]/95 to-[#2a1b05]/95 rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-xl relative border border-gold-400/30">
          <div className="flex items-center justify-between pb-4 border-b border-gold-400/20 mb-5">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Lock className="w-4 h-4 text-gold-300" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-gold-200">
                {t('portalTitle')}
              </span>
            </div>
            <span className="text-[10px] text-emerald-300 bg-emerald-950/70 border border-emerald-400/40 px-2 py-0.5 rounded font-mono font-bold">
              {t('sslEncrypted')}
            </span>
          </div>

          {/* QUICK DEMO CREDENTIALS ONE-CLICK FILL BUTTON */}
          <button
            type="button"
            onClick={() => {
              setUsername('modern');
              setPassword('Modern123');
            }}
            className="w-full mb-4 bg-gradient-to-r from-amber-400/25 via-gold-400/30 to-amber-500/25 hover:from-amber-400/35 hover:to-amber-500/35 border border-gold-300/50 text-gold-100 p-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer shadow-md group"
          >
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Sparkles className="w-4 h-4 text-gold-300 group-hover:rotate-12 transition-transform" />
              <span className="text-[11px]">{t('fillDemoBtn')}</span>
            </div>
            <span className="bg-gradient-to-r from-gold-300 to-amber-400 text-black px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-sm font-mono">
              modern / Modern123
            </span>
          </button>

          <form onSubmit={handleLogin} className="space-y-4 text-left rtl:text-right">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gold-200/90 mb-1">
                {t('usernameLabel')}
              </label>
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t('usernamePlaceholder')}
                className="w-full bg-[#271904] border border-gold-400/30 rounded-xl px-4 py-2.5 text-sm text-gold-100 placeholder-gold-300/40 focus:border-gold-300 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gold-200/90 mb-1">
                {t('passwordLabel')}
              </label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('passwordPlaceholder')}
                  className="w-full bg-[#271904] border border-gold-400/30 rounded-xl px-4 py-2.5 ltr:pr-11 rtl:pl-11 text-sm text-gold-100 placeholder-gold-300/40 focus:border-gold-300 focus:outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute ltr:right-3 rtl:left-3 top-1/2 -translate-y-1/2 text-gold-300/70 hover:text-gold-200 transition-colors p-1 cursor-pointer"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-3 bg-rose-950/70 border border-rose-400/50 rounded-xl text-rose-200 text-xs font-semibold">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-300 via-amber-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 text-black font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg shadow-amber-500/25 flex items-center justify-center space-x-2 rtl:space-x-reverse"
            >
              <span>{t('loginBtn')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>

          {/* CREATE NEW ACCOUNT BUTTON */}
          <div className="mt-5 pt-5 border-t border-gold-400/20 text-center">
            <p className="text-xs text-gold-200/70 mb-3">{t('noAccount')}</p>
            <button
              type="button"
              onClick={() => setIsRegisterOpen(true)}
              className="w-full bg-[#2c1d05] hover:bg-[#382608] border border-gold-400/40 text-gold-200 font-extrabold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2 rtl:space-x-reverse hover:border-gold-300"
            >
              <UserPlus className="w-4 h-4 text-gold-300" />
              <span>{t('createAccountBtn')}</span>
            </button>
          </div>
        </div>

        {/* ADNEX ADMIN HELPLINE SECTION */}
        <div className="mt-8 w-full max-w-md bg-gradient-to-b from-[#3a2709]/90 to-[#291a04]/90 rounded-2xl p-5 text-left rtl:text-right shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-gold-400/25">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-3">
            <HelpCircle className="w-4 h-4 text-gold-300 shrink-0" />
            <h3 className="text-xs font-extrabold text-gold-200 uppercase tracking-wider">
              {t('helplineTitle')}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-3">
            <a 
              href="https://wa.me/96878308991" 
              target="_blank" 
              rel="noreferrer"
              className="bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-400/40 p-2.5 rounded-xl flex items-center space-x-2 rtl:space-x-reverse text-emerald-300 transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <div className="flex flex-col text-[10px]">
                <span className="font-bold">{t('whatsappAdmin')}</span>
                <span className="font-mono text-emerald-100">0096878308991</span>
              </div>
            </a>

            <a 
              href="tel:0096878308991" 
              className="bg-blue-950/60 hover:bg-blue-900/70 border border-blue-400/40 p-2.5 rounded-xl flex items-center space-x-2 rtl:space-x-reverse text-blue-300 transition-colors"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <div className="flex flex-col text-[10px]">
                <span className="font-bold">{t('directCall')}</span>
                <span className="font-mono text-blue-100">0096878308991</span>
              </div>
            </a>
          </div>

          {/* Direct Query Message Sender */}
          <form onSubmit={handleSendQuery} className="space-y-2 mt-3 pt-3 border-t border-gold-400/15">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-gold-300/80 block">
              {t('sendQueryTitle')}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                placeholder={t('namePlaceholder')} 
                value={queryName}
                onChange={(e) => setQueryName(e.target.value)}
                className="bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:outline-none focus:border-gold-300 placeholder-gold-300/40"
              />
              <input 
                type="text" 
                placeholder={t('phonePlaceholder')} 
                value={queryContact}
                onChange={(e) => setQueryContact(e.target.value)}
                className="bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:outline-none focus:border-gold-300 placeholder-gold-300/40"
              />
            </div>
            <textarea
              rows={2}
              placeholder={t('msgPlaceholder')}
              value={queryMsg}
              onChange={(e) => setQueryMsg(e.target.value)}
              className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:outline-none focus:border-gold-300 resize-none placeholder-gold-300/40"
              required
            />
            {querySentMsg && (
              <p className="text-emerald-300 text-xs font-bold text-center bg-emerald-950/70 p-2 rounded-lg border border-emerald-400/40">
                {t('querySentSuccess')}
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-gold-400/25 hover:bg-gold-400/40 border border-gold-300/50 text-gold-200 font-extrabold py-1.5 px-3 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center space-x-1 rtl:space-x-reverse"
            >
              <Send className="w-3 h-3 text-gold-300" />
              <span>{t('submitInquiryBtn')}</span>
            </button>
          </form>
        </div>
      </section>

      {/* LIVE DEMO EMBEDDED PREVIEW SECTION */}
      <section className="py-12 bg-gradient-to-b from-[#2b1b04]/90 via-[#3a2708]/90 to-[#271903]/90 border-y border-gold-400/25 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-gold-400/20 border border-gold-300/40 px-3.5 py-1 rounded-full text-gold-200 text-xs font-extrabold uppercase tracking-widest mb-3 shadow-md">
            <Tv className="w-3.5 h-3.5 text-gold-300" />
            <span>{t('testbedBadge')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-white drop-shadow-md">
            {t('previewTitle')}
          </h2>
          <p className="text-gold-200/90 text-xs sm:text-sm max-w-xl mx-auto mt-2 mb-8 font-medium">
            {t('previewSubtitle')}
          </p>

          {/* TV SIGNAGE & MOBILE LANDSCAPE TIP CALLOUT */}
          <div className="max-w-5xl mx-auto mb-6 bg-gradient-to-r from-[#2c1a02]/95 via-[#422c06]/95 to-[#2c1a02]/95 border border-gold-400/40 rounded-2xl p-4 sm:p-5 text-left rtl:text-right flex flex-col sm:flex-row items-start sm:items-center gap-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md relative overflow-hidden">
            <div className="p-3 bg-gradient-to-br from-gold-400/20 to-amber-500/10 rounded-xl border border-gold-400/30 shrink-0 text-gold-300 shadow-inner">
              <Tv className="w-6 h-6" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-gold-300 font-extrabold text-xs uppercase tracking-wider">
                <Smartphone className="w-4 h-4 text-amber-400" />
                <RotateCw className="w-3.5 h-3.5 text-gold-300 animate-spin-slow" />
                <span>{t('landscapeTipTitle')}</span>
              </div>
              <p className="text-xs sm:text-[13px] text-gold-100/90 leading-relaxed font-medium">
                {t('landscapeTipBody')}
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.5)] bg-gradient-to-br from-[#3b2708] to-[#1e1302] border border-gold-400/30 max-w-5xl mx-auto">
            <div className="bg-[#2a1b05] px-4 py-2.5 border-b border-gold-400/20 flex items-center justify-between">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="text-xs text-gold-200/80 font-mono mx-2">{t('displayStreamText')} • {appState.brandTitleEn}</span>
              </div>
              <button
                onClick={onLaunchLiveSignage}
                className="bg-gradient-to-r from-gold-300 to-amber-400 hover:from-gold-200 hover:to-gold-300 text-black text-xs font-black px-3.5 py-1.5 rounded-lg uppercase tracking-wider flex items-center space-x-1.5 rtl:space-x-reverse transition-all cursor-pointer shadow-md"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t('launchFullscreenBtn')}</span>
              </button>
            </div>

            {/* Embedded Live Signage Container Preview */}
            <div className="p-4 sm:p-6 bg-gradient-to-br from-[#1e1302] via-[#2a1b05] to-[#120a01] min-h-[460px] flex flex-col justify-center items-center relative overflow-hidden">
              
              {/* ADNEX GOLD SIGNAGE BRANDED DEMO BOARD */}
              <div className={`w-full max-w-4xl border-2 rounded-2xl p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl text-left rtl:text-right relative transition-all duration-500 ${DEMO_THEME_CONFIGS[demoTheme].boardBg}`}>
                
                {/* TOP BRANDING HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-400/20 pb-4 mb-5 gap-3">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-300 via-amber-400 to-gold-600 p-0.5 shadow-lg flex items-center justify-center shrink-0">
                      <img src={appLogoImg} alt="Adnex Jewellery Signage Emblem" loading="lazy" className="w-full h-full object-cover rounded-[10px]" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <h3 className="text-xl sm:text-2xl font-serif font-black text-gold-200 tracking-wide">
                          {isAr || demoLang === 'ar' ? 'أدنيكس لافتات الذهب' : 'Adnex Gold Signage'}
                        </h3>
                        <span className="bg-gold-500/20 border border-gold-400/40 text-gold-300 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">
                          {t('demoBoardBadge')}
                        </span>
                      </div>
                      <p className="text-xs font-cairo text-gold-300/90 font-bold">
                        {isAr || demoLang === 'ar' ? 'أدنيكس لافتات الذهب الرقمية المباشرة' : 'Live Gold Rate Display System'}
                      </p>
                    </div>
                  </div>

                  {/* ACTIVE COUNTRY & LIVE API SYNC BADGE */}
                  <div className="flex items-center space-x-2.5 sm:self-center">
                    <div className="bg-[#241703] border border-gold-400/30 px-3 py-1.5 rounded-xl flex items-center space-x-2 shadow-inner">
                      <span className="text-base">{activeFx.flag}</span>
                      <div className="text-left leading-none">
                        <span className="block text-xs font-extrabold text-gold-100">{activeFx.name}</span>
                        <span className="block text-[9px] font-mono text-gold-400 font-bold">{activeFx.currency} ({activeFx.symbolAr})</span>
                      </div>
                    </div>

                    <div className="bg-emerald-950/90 border border-emerald-400/50 text-emerald-300 px-3 py-1.5 rounded-xl text-[11px] font-mono font-black flex items-center space-x-1.5 shadow-md animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>LIVE API SYNCED</span>
                    </div>
                  </div>
                </div>

                {/* WEIGHT UNIT SELECTOR TABS & AUTO LANGUAGE SMALL ICON BUTTON */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 bg-[#120a01] p-2 rounded-xl border border-gold-500/20 gap-2">
                  <div className="flex items-center space-x-3 text-xs text-gold-300 font-bold flex-wrap gap-y-1.5">
                    <div className="flex items-center space-x-2">
                      <Coins className="w-4 h-4 text-gold-400" />
                      <span className="uppercase tracking-wider">Weight Units:</span>
                    </div>

                    {/* SMALL AUTO LANGUAGE ROTATION ICON BUTTON */}
                    <button
                      type="button"
                      onClick={() => setIsAutoLangActive(!isAutoLangActive)}
                      title="Auto Rotate Language (EN ↔ AR) / تدوير اللغة تلقائياً"
                      className={`px-2.5 py-1 rounded-md text-[11px] font-extrabold flex items-center space-x-1.5 transition-all cursor-pointer ${
                        isAutoLangActive
                          ? 'bg-emerald-500 text-black shadow-lg animate-pulse ring-1 ring-emerald-300'
                          : 'bg-[#1a1102] text-gold-200/80 border border-gold-500/30 hover:border-gold-400/60 hover:text-white'
                      }`}
                    >
                      <Languages className={`w-3.5 h-3.5 ${isAutoLangActive ? 'text-black animate-spin-slow' : 'text-gold-400'}`} />
                      <span>Auto Lang:</span>
                      <span className={`font-mono ${isAutoLangActive ? 'text-black font-black' : 'text-emerald-400'}`}>
                        {demoLang.toUpperCase()} {isAutoLangActive ? '(AUTO)' : 'OFF'}
                      </span>
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 w-full sm:w-auto">
                    {(['Gram', 'Tola', 'Ounce', 'KG'] as const).map(u => (
                      <button
                        key={u}
                        onClick={() => setDemoUnit(u)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                          demoUnit === u 
                            ? 'bg-gradient-to-r from-gold-300 to-amber-400 text-black font-black shadow-md' 
                            : 'bg-[#1a1102] text-gold-200/70 border border-gold-500/20 hover:border-gold-400/40'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                {/* PROMINENT PURITIES GRID (24K, 22K, 21K, 18K) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {/* 24K */}
                  <div className="bg-gradient-to-b from-[#2a1d06] to-[#181002] border-2 border-gold-400/50 p-3.5 rounded-xl shadow-lg relative overflow-hidden group hover:border-gold-300 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gold-300 font-extrabold uppercase tracking-wider">24K Gold</span>
                      <span className="text-[9px] bg-gold-500/20 text-gold-300 px-1.5 py-0.5 rounded font-mono font-bold">999.9</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-mono font-black text-gold-200 tracking-tight my-1 gold-text-glow">
                      {r24}
                    </div>
                    <div className="text-[10px] text-gold-400/80 font-bold flex justify-between items-center border-t border-gold-500/20 pt-1 mt-1">
                      <span>{activeFx.currency} / {demoUnit}</span>
                      <span className="font-cairo" dir="rtl">{activeFx.symbolAr}</span>
                    </div>
                  </div>

                  {/* 22K */}
                  <div className="bg-gradient-to-b from-[#2a1d06] to-[#181002] border border-gold-400/40 p-3.5 rounded-xl shadow-lg relative overflow-hidden group hover:border-gold-300 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gold-300 font-extrabold uppercase tracking-wider">22K Gold</span>
                      <span className="text-[9px] bg-gold-500/20 text-gold-300 px-1.5 py-0.5 rounded font-mono font-bold">916</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-mono font-black text-gold-200 tracking-tight my-1">
                      {r22}
                    </div>
                    <div className="text-[10px] text-gold-400/80 font-bold flex justify-between items-center border-t border-gold-500/20 pt-1 mt-1">
                      <span>{activeFx.currency} / {demoUnit}</span>
                      <span className="font-cairo" dir="rtl">{activeFx.symbolAr}</span>
                    </div>
                  </div>

                  {/* 21K */}
                  <div className="bg-gradient-to-b from-[#2a1d06] to-[#181002] border border-gold-400/40 p-3.5 rounded-xl shadow-lg relative overflow-hidden group hover:border-gold-300 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gold-300 font-extrabold uppercase tracking-wider">21K Gold</span>
                      <span className="text-[9px] bg-gold-500/20 text-gold-300 px-1.5 py-0.5 rounded font-mono font-bold">875</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-mono font-black text-gold-200 tracking-tight my-1">
                      {r21}
                    </div>
                    <div className="text-[10px] text-gold-400/80 font-bold flex justify-between items-center border-t border-gold-500/20 pt-1 mt-1">
                      <span>{activeFx.currency} / {demoUnit}</span>
                      <span className="font-cairo" dir="rtl">{activeFx.symbolAr}</span>
                    </div>
                  </div>

                  {/* 18K */}
                  <div className="bg-gradient-to-b from-[#2a1d06] to-[#181002] border border-gold-400/40 p-3.5 rounded-xl shadow-lg relative overflow-hidden group hover:border-gold-300 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gold-300 font-extrabold uppercase tracking-wider">18K Gold</span>
                      <span className="text-[9px] bg-gold-500/20 text-gold-300 px-1.5 py-0.5 rounded font-mono font-bold">750</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-mono font-black text-gold-200 tracking-tight my-1">
                      {r18}
                    </div>
                    <div className="text-[10px] text-gold-400/80 font-bold flex justify-between items-center border-t border-gold-500/20 pt-1 mt-1">
                      <span>{activeFx.currency} / {demoUnit}</span>
                      <span className="font-cairo" dir="rtl">{activeFx.symbolAr}</span>
                    </div>
                  </div>
                </div>

                {/* QURAN AUDIO RECITATION BAR WITH PLAY ICON */}
                <div className="mt-4 bg-gradient-to-r from-[#1c1203] via-[#2d1e06] to-[#1c1203] border border-gold-500/30 rounded-xl p-2.5 sm:p-3 flex items-center justify-between shadow-lg">
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={toggleQuranAudio}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
                        isQuranPlaying
                          ? 'bg-emerald-500 text-black animate-pulse'
                          : 'bg-gold-500 hover:bg-gold-400 text-black font-extrabold'
                      }`}
                    >
                      {isQuranPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                    </button>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-serif font-black text-gold-200">Surah Ar-Rahman (سورة الرحمن)</span>
                        <span className="text-[10px] bg-gold-500/20 text-gold-300 border border-gold-400/30 px-1.5 py-0.2 rounded font-mono">Audio Quran</span>
                      </div>
                      <p className="text-[10px] text-gold-400/80 font-cairo">تلاوة عذبة مباركة - أدنيكس للافتات الذهب</p>
                    </div>
                  </div>

                  {/* ANIMATED AUDIO WAVEFORM */}
                  <div className="flex items-center space-x-1.5">
                    {isQuranPlaying ? (
                      <div className="flex items-end space-x-0.5 h-6 px-2">
                        <span className="w-1 bg-gold-400 rounded animate-bounce h-3" style={{ animationDelay: '0ms' }} />
                        <span className="w-1 bg-gold-300 rounded animate-bounce h-5" style={{ animationDelay: '150ms' }} />
                        <span className="w-1 bg-gold-400 rounded animate-bounce h-2" style={{ animationDelay: '300ms' }} />
                        <span className="w-1 bg-gold-200 rounded animate-bounce h-6" style={{ animationDelay: '100ms' }} />
                        <span className="w-1 bg-gold-400 rounded animate-bounce h-4" style={{ animationDelay: '250ms' }} />
                      </div>
                    ) : (
                      <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">Click Play Icon to Listen</span>
                    )}
                    <Volume2 className={`w-4 h-4 ${isQuranPlaying ? 'text-emerald-400 animate-pulse' : 'text-gold-500/50'}`} />
                  </div>
                </div>

                {/* MULTI-UNIT REFERENCE TABLE FOR ACTIVE COUNTRY */}
                <div className="mt-4 bg-[#120a01] border border-gold-500/20 rounded-xl p-3">
                  <div className="flex justify-between items-center mb-2 border-b border-gold-500/20 pb-1.5">
                    <span className="text-[11px] font-extrabold uppercase text-gold-300 tracking-wider flex items-center space-x-1.5">
                      <Activity className="w-3.5 h-3.5 text-gold-400" />
                      <span>{activeFx.name} ({activeFx.currency}) Complete Unit Breakdown</span>
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">Live Rates Matrix</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                    <div className="bg-[#1a1002] p-2 rounded-lg border border-gold-500/15">
                      <span className="block text-[9px] text-gold-400/80 uppercase font-bold">Gram (1g 24K)</span>
                      <span className="font-mono font-bold text-gold-200 text-sm">{calcUnitRate(base24_gram, 'Gram', activeFx.decimals)}</span>
                      <span className="text-[9px] text-gray-400 block">{activeFx.currency}</span>
                    </div>
                    <div className="bg-[#1a1002] p-2 rounded-lg border border-gold-500/15">
                      <span className="block text-[9px] text-gold-400/80 uppercase font-bold">Tola (11.66g 24K)</span>
                      <span className="font-mono font-bold text-gold-200 text-sm">{calcUnitRate(base24_gram, 'Tola', activeFx.decimals)}</span>
                      <span className="text-[9px] text-gray-400 block">{activeFx.currency}</span>
                    </div>
                    <div className="bg-[#1a1002] p-2 rounded-lg border border-gold-500/15">
                      <span className="block text-[9px] text-gold-400/80 uppercase font-bold">Ounce (31.10g 24K)</span>
                      <span className="font-mono font-bold text-gold-200 text-sm">{calcUnitRate(base24_gram, 'Ounce', activeFx.decimals)}</span>
                      <span className="text-[9px] text-gray-400 block">{activeFx.currency}</span>
                    </div>
                    <div className="bg-[#1a1002] p-2 rounded-lg border border-gold-500/15">
                      <span className="block text-[9px] text-gold-400/80 uppercase font-bold">KG (1000g 24K)</span>
                      <span className="font-mono font-bold text-gold-200 text-sm">{calcUnitRate(base24_gram, 'KG', activeFx.decimals)}</span>
                      <span className="text-[9px] text-gray-400 block">{activeFx.currency}</span>
                    </div>
                  </div>
                </div>

                {/* PHOTO SHOWCASE & LIVE MARKET GOLD TREND GRAPH GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                  {/* PHOTO SHOWCASE BANNER */}
                  <div className="bg-[#120a01] border border-gold-500/20 rounded-xl p-3 flex flex-col justify-between relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[11px] font-extrabold text-gold-300 uppercase tracking-wider flex items-center space-x-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-gold-400" />
                        <span>Jewellery Showcase Photo</span>
                      </span>
                      <span className="text-[9px] bg-gold-500/20 text-gold-300 px-2 py-0.5 rounded font-mono font-bold">
                        {activePhotoIndex + 1} / {JEWELRY_PHOTOS.length}
                      </span>
                    </div>

                    <div className="relative h-28 rounded-lg overflow-hidden border border-gold-500/20 shadow-inner">
                      <img 
                        src={JEWELRY_PHOTOS[activePhotoIndex].url} 
                        alt={`${JEWELRY_PHOTOS[activePhotoIndex].title} — Luxury Gold Jewellery Showcase`} 
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-2.5">
                        <span className="text-xs font-serif font-black text-gold-100">{JEWELRY_PHOTOS[activePhotoIndex].title}</span>
                        <span className="text-[10px] font-mono text-gold-400">Item Code: {JEWELRY_PHOTOS[activePhotoIndex].code}</span>
                      </div>
                    </div>

                    {/* PHOTO DOT INDICATORS */}
                    <div className="flex justify-center items-center space-x-1.5 mt-2">
                      {JEWELRY_PHOTOS.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePhotoIndex(idx)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            activePhotoIndex === idx ? 'w-5 bg-gold-400' : 'w-1.5 bg-gold-500/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* LIVE GOLD MARKET TREND GRAPH */}
                  <div className="bg-[#120a01] border border-gold-500/20 rounded-xl p-3 flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[11px] font-extrabold text-gold-300 uppercase tracking-wider flex items-center space-x-1.5">
                        <LineChart className="w-3.5 h-3.5 text-gold-400" />
                        <span>{activeFx.name} 24h Gold Price Graph</span>
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono font-extrabold flex items-center space-x-0.5">
                        <TrendingUp className="w-3 h-3" />
                        <span>+0.42%</span>
                      </span>
                    </div>

                    {/* SVG GRAPH CANVAS */}
                    <div className="relative h-28 w-full bg-[#181003] rounded-lg border border-gold-500/15 p-2 flex flex-col justify-between">
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>High: {(base24_gram * 1.008).toFixed(activeFx.decimals)} {activeFx.currency}</span>
                        <span>Low: {(base24_gram * 0.992).toFixed(activeFx.decimals)} {activeFx.currency}</span>
                      </div>

                      <svg className="w-full h-14 overflow-visible" viewBox="0 0 300 50">
                        <defs>
                          <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M 0 40 Q 40 10, 80 30 T 160 15 T 240 25 T 300 8 L 300 50 L 0 50 Z"
                          fill="url(#goldGradient)"
                        />
                        <path
                          d="M 0 40 Q 40 10, 80 30 T 160 15 T 240 25 T 300 8"
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="300" cy="8" r="3.5" fill="#10b981" />
                        <circle cx="300" cy="8" r="6" fill="#10b981" opacity="0.4" className="animate-ping" />
                      </svg>

                      <div className="flex justify-between text-[9px] font-mono text-gold-400/80 pt-1">
                        <span>00:00 Market</span>
                        <span>12:00 Midday</span>
                        <span className="text-emerald-300 font-bold">Now Live ({activeFx.currency})</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FOOTER BAR WITH THEME SELECTOR COLUMN & MAKING CHARGE */}
                <div className="mt-4 pt-3 border-t border-gold-400/20 flex flex-col gap-3">
                  {/* THEME SELECTION OPTION COLUMN IN FOOTER */}
                  <div className="bg-[#120a01]/80 p-2.5 rounded-xl border border-gold-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-inner">
                    <div className="flex items-center space-x-2 text-xs text-gold-300 font-extrabold uppercase tracking-wider">
                      <Palette className="w-4 h-4 text-gold-400 shrink-0" />
                      <span>Display Theme / ثيم العرض:</span>
                    </div>
                    
                    {/* COLUMN / ROW OF THEME ICON OPTIONS */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 w-full sm:w-auto">
                      {[
                        { id: 'gold', name: 'Royal Gold', icon: Crown, color: 'from-amber-400 to-yellow-600 text-black' },
                        { id: 'dark', name: 'Dark Obsidian', icon: Moon, color: 'from-slate-400 to-slate-700 text-white' },
                        { id: 'emerald', name: 'Emerald', icon: Sparkles, color: 'from-emerald-400 to-teal-700 text-black' },
                        { id: 'rose', name: 'Rose Gold', icon: Sun, color: 'from-rose-300 to-pink-600 text-black' },
                        { id: 'sapphire', name: 'Sapphire', icon: Gem, color: 'from-blue-400 to-indigo-700 text-white' },
                      ].map(t => {
                        const IconComp = t.icon;
                        const isActive = demoTheme === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => setDemoTheme(t.id as any)}
                            title={`Switch to ${t.name} Theme`}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                              isActive
                                ? 'bg-gradient-to-r ' + t.color + ' shadow-lg font-black scale-105 ring-1 ring-white/50'
                                : 'bg-[#1a1102] text-gold-200/70 border border-gold-500/20 hover:border-gold-400/40 hover:text-white'
                            }`}
                          >
                            <IconComp className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{t.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* BOTTOM FOOTER INFO & LINK */}
                  <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gold-200/80 gap-2">
                    <div className="flex items-center space-x-3 flex-wrap">
                      <span>Making Charge: <strong className="text-gold-100">{appState.makingChargePercent || 2.0}%</strong></span>
                      <span className="text-gold-500/40">|</span>
                      <span>Auto-Update Interval: <strong className="text-gold-100">Live Tick</strong></span>
                      <span className="text-gold-500/40">|</span>
                      <span>Active Theme: <strong className="text-gold-300 font-mono uppercase">{DEMO_THEME_CONFIGS[demoTheme].name}</strong></span>
                    </div>
                    <button 
                      onClick={onLaunchLiveSignage}
                      className="text-gold-300 hover:text-gold-100 font-extrabold flex items-center space-x-1.5 transition-colors bg-gold-500/15 border border-gold-400/30 px-3 py-1 rounded-lg hover:bg-gold-500/25 cursor-pointer shrink-0"
                    >
                      <span>Open Interactive Live Signage</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING CHART SECTION */}
      <section className="py-16 px-4 lg:px-8 max-w-6xl mx-auto w-full text-center">
        <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-gold-400/20 border border-gold-300/40 px-3.5 py-1 rounded-full text-gold-200 text-xs font-extrabold uppercase tracking-widest mb-3">
          <Award className="w-3.5 h-3.5 text-gold-300" />
          <span>{t('pricingBadge')}</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-serif text-white drop-shadow-md">
          {t('pricingTitle')}
        </h2>
        <p className="text-gold-200/90 text-sm max-w-xl mx-auto mt-2 mb-12 font-medium">
          {t('pricingSubtitle')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* FREE TRIAL CARD */}
          <div className="bg-gradient-to-b from-[#382607]/90 to-[#261903]/90 border border-gold-400/30 rounded-3xl p-8 text-left rtl:text-right flex flex-col justify-between hover:border-gold-300 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{t('freeTrialTitle')}</h3>
                  <p className="text-xs text-gold-200/70 mt-1">{t('freeTrialSub')}</p>
                </div>
                <span className="bg-emerald-950/80 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-400/40 font-mono">
                  $0
                </span>
              </div>

              <div className="my-6">
                <span className="text-4xl font-extrabold text-gold-200">{t('daysCount')}</span>
                <span className="text-xs text-gold-200/70 block mt-1">{t('noCardReq')}</span>
              </div>

              <ul className="space-y-3 text-xs text-gold-100">
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t('trialFeat1')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t('trialFeat2')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t('trialFeat3')}</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => setIsRegisterOpen(true)}
              className="mt-8 w-full bg-gold-400/20 hover:bg-gold-400/35 border border-gold-300/40 text-gold-100 font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t('startTrialBtn')}
            </button>
          </div>

          {/* MONTHLY SUBSCRIPTION CARD */}
          <div className="bg-gradient-to-b from-[#46310c]/95 to-[#2c1d04]/95 border-2 border-gold-400/70 rounded-3xl p-8 text-left rtl:text-right flex flex-col justify-between relative shadow-[0_15px_45px_rgba(212,175,55,0.25)]">
            <div className="absolute -top-3.5 ltr:right-6 rtl:left-6 bg-gradient-to-r from-gold-300 to-amber-400 text-black text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full shadow-lg">
              {t('mostPopular')}
            </div>

            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gold-200">{t('monthlySubTitle')}</h3>
                  <p className="text-xs text-gold-200/70 mt-1">{t('monthlySubSub')}</p>
                </div>
                <Zap className="w-5 h-5 text-gold-300 shrink-0" />
              </div>

              <div className="my-6">
                <div className="flex items-baseline space-x-2 rtl:space-x-reverse">
                  <span className="text-4xl font-extrabold font-mono text-gold-300">{getLocalPrice()}</span>
                </div>
                <span className="text-xs text-gold-200/80 block mt-1">
                  {t('adaptedFor')} <strong className="text-gold-200">{selectedCountry}</strong>
                </span>
              </div>

              <ul className="space-y-3 text-xs text-gold-100">
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>{t('subFeat1')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>{t('subFeat2')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>{t('subFeat3')}</span>
                </li>
                <li className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Check className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>{t('subFeat4')}</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => setIsRegisterOpen(true)}
              className="mt-8 w-full bg-gradient-to-r from-gold-300 via-amber-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 text-black font-black py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-xl cursor-pointer"
            >
              {t('subscribeNowBtn')}
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-gradient-to-b from-[#241703] to-[#180f01] border-t border-gold-400/30 pt-12 pb-8 px-4 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-gold-400/20">
          
          {/* Col 1: Company details */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gold-300 to-amber-500 p-0.5 flex items-center justify-center font-black text-black text-xs shadow-md">
                A
              </div>
              <span className="text-lg font-serif font-bold text-gold-100">ADNEX Solution</span>
            </div>
            <p className="text-xs text-gold-200/70 leading-relaxed">
              Leading provider of automated digital signage software, gold rate broadcast systems, and smart TV visual engines.
            </p>
            <div className="pt-1">
              <span className="text-[10px] text-gold-300 font-mono font-bold bg-[#2e1d05] border border-gold-400/30 px-2 py-1 rounded">
                Domain: adnexsolution.online
              </span>
            </div>
          </div>

          {/* Col 2: Support Email & Web */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider">Contact & Domain</h4>
            <ul className="space-y-2 text-xs text-gold-200/90">
              <li className="flex items-center space-x-2">
                <Globe className="w-3.5 h-3.5 text-gold-400" />
                <a href="https://adnexsolution.online" target="_blank" rel="noreferrer" className="hover:text-gold-100 font-mono">
                  adnexsolution.online
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-gold-400" />
                <a href="mailto:glodaladnex@gmail.com" className="hover:text-gold-100 font-mono">
                  glodaladnex@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: WhatsApp & Socials */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider">WhatsApp & Social</h4>
            <ul className="space-y-2 text-xs text-gold-200/90">
              <li className="flex items-center space-x-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <a href="https://wa.me/96878308991" target="_blank" rel="noreferrer" className="hover:text-gold-100 font-mono">
                  WhatsApp: 0096878308991
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
                <a href="tel:0096878308991" className="hover:text-gold-100 font-mono">
                  Direct Call: 0096878308991
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Instagram className="w-3.5 h-3.5 text-amber-300" />
                <a href="https://www.instagram.com/adnex_solution" target="_blank" rel="noreferrer" className="hover:text-gold-100 font-mono">
                  @adnex_solution
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Regional Coverage */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider">Active Regional Coverage</h4>
            <p className="text-xs text-gold-200/70 leading-relaxed">
              Serving top jewellery houses across Oman, UAE, Saudi Arabia, Kuwait, Qatar, Bahrain, India, Turkey, Egypt, Jordan, Malaysia, Singapore, Sri Lanka, Pakistan, Bangladesh, Nepal, USA, UK, Europe, Australia, and global markets.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gold-300/70 gap-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 text-center sm:text-left">
            <p>© {new Date().getFullYear()} ADNEX Solution. All Rights Reserved.</p>
            <span className="hidden sm:inline">·</span>
            <p className="text-gold-200/80">
              Powered by{' '}
              <a href="https://adnexsolution.com" target="_blank" rel="noopener noreferrer" className="text-gold-300 hover:text-gold-100 underline">
                ADNEX Solution (adnexsolution.com)
              </a>{' '}
              ·{' '}
              <a href="https://www.linkedin.com/in/adnan-t-48b016405" target="_blank" rel="noopener noreferrer" className="hover:text-gold-100 underline">
                Muscat, Oman
              </a>
            </p>
          </div>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <span>Support: glodaladnex@gmail.com</span>
            <span>•</span>
            <button onClick={onLaunchLiveSignage} className="text-gold-300 hover:text-gold-100 underline cursor-pointer">
              Launch Signage Engine
            </button>
          </div>
        </div>
      </footer>

      {/* CREATE NEW ACCOUNT REGISTRATION MODAL */}
      {isRegisterOpen && (
        <div className="fixed inset-0 bg-[#120b02]/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-b from-[#3b2708] to-[#251804] border border-gold-400/40 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-gold-400/20 pb-3">
              <div>
                <h3 className="text-base font-bold text-gold-200 font-serif">Create New Signage Account</h3>
                <p className="text-[10px] text-gold-200/70">Routes to Super Admin for verification & trial activation</p>
              </div>
              <button 
                onClick={() => setIsRegisterOpen(false)}
                className="text-gold-300 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            {regSuccessMsg ? (
              <div className="p-4 bg-emerald-950/80 border border-emerald-400/50 rounded-xl text-emerald-300 text-xs font-bold text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p>{regSuccessMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3 text-left">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Company / Shop Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Al Mas Gold LLC"
                      value={regForm.companyName}
                      onChange={(e) => setRegForm({...regForm, companyName: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none placeholder-gold-300/40"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Contact Person</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Salim Al Mamari"
                      value={regForm.contactName}
                      onChange={(e) => setRegForm({...regForm, contactName: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none placeholder-gold-300/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Email Address</label>
                    <input 
                      type="email"
                      required
                      placeholder="info@jeweller.com"
                      value={regForm.email}
                      onChange={(e) => setRegForm({...regForm, email: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none placeholder-gold-300/40"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Phone / WhatsApp</label>
                    <input 
                      type="text"
                      required
                      placeholder="+968 9123 4567"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({...regForm, phone: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none placeholder-gold-300/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Country</label>
                    <select
                      value={regForm.country}
                      onChange={(e) => setRegForm({...regForm, country: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none"
                    >
                      {COUNTRIES.map(c => (
                        <option key={c.code} value={c.name} className="bg-[#1f1403] text-gold-100">
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Desired Username</label>
                    <input 
                      type="text"
                      required
                      placeholder="username"
                      value={regForm.username}
                      onChange={(e) => setRegForm({...regForm, username: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none font-mono placeholder-gold-300/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-gold-200/80 mb-1">Account Password</label>
                  <div className="relative">
                    <input 
                      type={showRegPassword ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      value={regForm.password}
                      onChange={(e) => setRegForm({...regForm, password: e.target.value})}
                      className="w-full bg-[#241703] border border-gold-400/30 rounded-lg p-2 pr-9 text-xs text-gold-100 focus:border-gold-300 focus:outline-none font-mono placeholder-gold-300/40"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gold-300/70 hover:text-gold-200 transition-colors p-1 cursor-pointer"
                      title={showRegPassword ? "Hide password" : "Show password"}
                    >
                      {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="pt-2 flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsRegisterOpen(false)}
                    className="px-4 py-2 bg-gold-400/20 hover:bg-gold-400/30 rounded-lg text-xs font-bold uppercase cursor-pointer text-gold-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-gold-300 to-amber-400 text-black font-extrabold rounded-lg text-xs uppercase cursor-pointer shadow-md"
                  >
                    Submit for Admin Verification
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
