export interface Slide {
  img: string;
  mediaType?: 'image' | 'video';
  videoUrl?: string;
  code?: string;
  subEn: string;
  subAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface UserAccount {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  branch?: string;
  username: string;
  password: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  plan?: 'trial' | 'active' | 'expired';
  shopNameLocked?: boolean;
  shopNameEditCount?: number;
}

export interface HelplineQuery {
  id: string;
  name: string;
  contactInfo: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read';
}

export type SignageThemeId =
  | 'royal-emerald'
  | 'dark-obsidian'
  | 'ivory-luxury'
  | 'velvet-burgundy'
  | 'classic-bullion'
  | 'modern-minimalist'
  | 'rose-gold-luxury'
  | 'charcoal-gold'
  | 'emerald-gold'
  | 'crimson-gold'
  | 'sapphire-gold'
  | 'obsidian-gold'
  | 'oman-national'
  | 'eid-mubarak'
  | 'wedding-luxury'
  | 'winter-frost'
  | 'summer-glow';

export interface AppState {
  adminUser: string;
  adminPass: string;
  brandTitleEn: string;
  brandTitleAr: string;
  brandSubEn: string;
  brandSubAr: string;
  shopLogoUrl?: string; // Direct shop logo upload
  rateSource: 'simulated' | 'api' | 'manual';
  arabicNumbersFormat: 'eastern' | 'western';
  base24: number;
  base22: number;
  base21: number;
  base18: number;
  ouncePrice: number;
  usdOmrFactor: number;
  tickerText: string;
  rssFeedUrl: string;
  enableThresholdAlert: boolean;
  thresholdMin24k: number;
  thresholdMax24k: number;
  chartPoints: number[];
  qrCodeText: string;
  qrCodeLabelEn: string;
  qrCodeLabelAr: string;
  slides: Slide[];
  
  // Phase 3 Customization fields
  weightUnit?: string; // Active interactive weight unit selection
  selectedWeightUnits?: string[]; // Multi-select weight units
  mainPurities?: ('24K' | '22K' | '21K' | '18K')[]; // Displayed gold purities
  multiCountryList?: string[]; // Flexible list of selected global countries

  // Dynamic factors for international rates relative to USD per gram
  factorUae: number;       // AED factor (default 3.6725)
  factorSaudi: number;     // SAR factor (default 3.75)
  factorKuwait: number;    // KWD factor (default 0.307)
  factorSingapore: number; // SGD factor (default 1.34)
  factorIndia: number;     // INR factor (default 83.5)
  factorQatar?: number;    // QAR factor (default 3.64)
  factorBahrain?: number;  // BHD factor (default 0.376)
  factorOman?: number;     // OMR factor (default 0.3845)
  factorTurkey?: number;   // TRY factor (default 32.5)
  factorEgypt?: number;    // EGP factor (default 48.2)
  factorJordan?: number;   // JOD factor (default 0.709)
  factorUk?: number;       // GBP factor (default 0.785)
  factorUsa?: number;      // USD factor (1.00)
  visibleCurrencies?: string[]; // List of visible currencies in the sidebar
  selectedCurrency?: 'OMR' | 'USD' | 'EUR'; // Selected display currency
  omrToUsdRate?: number; // Fetched OMR to USD exchange rate
  omrToEurRate?: number; // Fetched OMR to EUR exchange rate
  selectedTheme?: SignageThemeId; // Selected visual theme
  makingChargePercent?: number; // Custom making charge percentage (0% to 10%)
  enableBezel?: boolean; // Toggle simulating physical bezel border
  lastSynced?: number; // timestamp in ms of last successful API gold sync
  signageLangMode?: 'en' | 'ar' | 'auto'; // Signage language display / loop mode
  audioMode?: 'quran' | 'radio'; // Signage audio player source
  
  // Shop Name One-Time Edit & Lock Enforcement
  shopNameLocked?: boolean;
  shopNameEditCount?: number;
  initialShopNameEn?: string;

  // Google Slides Signage Integration
  googleSlidesEnabled?: boolean;
  googleSlidesPresentationId?: string;
  googleSlidesUrl?: string;
  googleSlidesDelayMs?: number; // Slide transition speed in ms (default 5000)
  googleSlidesMode?: 'embed' | 'overlay' | 'slideshow';
  googleSlidesTitle?: string;

  // Custom Price Milestone Alerts
  priceAlerts?: PriceAlertRule[];
  priceAlertLogs?: PriceAlertLogEntry[];
  enablePushNotifications?: boolean;
}

export type PriceAlertAsset = '24K' | '22K' | '21K' | '18K' | 'OUNCE_USD';
export type PriceAlertCondition = 'above' | 'below';
export type PriceAlertNotifyMode = 'visual' | 'push' | 'both';

export interface PriceAlertRule {
  id: string;
  label: string;
  asset: PriceAlertAsset;
  condition: PriceAlertCondition;
  targetPrice: number;
  currency: 'OMR' | 'USD' | 'EUR';
  notifyMode: PriceAlertNotifyMode;
  playSound: boolean;
  repeatMode: 'once' | 'cooldown';
  cooldownMinutes?: number;
  enabled: boolean;
  triggeredCount?: number;
  lastTriggeredAt?: number;
  lastTriggeredPrice?: number;
  createdAt: number;
}

export interface PriceAlertLogEntry {
  id: string;
  ruleId: string;
  label: string;
  asset: PriceAlertAsset;
  condition: PriceAlertCondition;
  targetPrice: number;
  actualPrice: number;
  currency: 'OMR' | 'USD' | 'EUR';
  notifyMode: PriceAlertNotifyMode;
  timestamp: number;
}

export interface PriceNotification {
  type: 'spike' | 'drop' | 'milestone_above' | 'milestone_below';
  percentChange: number;
  oldPrice: number;
  newPrice: number;
  timestamp: number;
  milestoneLabel?: string;
  assetLabel?: string;
  targetPrice?: number;
  currencyCode?: string;
}
