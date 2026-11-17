import { AppState } from '../types';

export const DEFAULT_STATE: AppState = {
  adminUser: "admin",
  adminPass: "adnex2026",
  brandTitleEn: "MODERN JEWELLERY HOUSE L.L.C.",
  brandTitleAr: "مودرن جيويلري هاوس ش.م.م",
  initialShopNameEn: "MODERN JEWELLERY HOUSE L.L.C.",
  shopNameLocked: false,
  shopNameEditCount: 0,
  brandSubEn: "MUTTRAH SOUQ | TEL: 24711601",
  brandSubAr: "سوق مطرح | هاتف: ٢٤٧١١٦٠١",
  shopLogoUrl: "/src/assets/images/app_gold_logo_1788750516306.jpg",
  rateSource: "api", // Options: 'simulated', 'api', 'manual'
  arabicNumbersFormat: "western", // Options: 'eastern' (٠-٩) or 'western' (0-9)
  base24: 28.550,
  base22: 26.170,
  base21: 24.980,
  base18: 21.410,
  ouncePrice: 2442.80,
  usdOmrFactor: 0.3850,
  tickerText: "* Live Market Rates Powered by Adnex Solution * Welcome to Modern Jewellery House LLC * Special Offer on 22K Wedding Sets * Zero Commission on Exchange * Muttrah Souq Branch *",
  rssFeedUrl: "https://news.google.com/rss/search?q=gold+market+business&hl=en-US&gl=US&ceid=US:en",
  enableThresholdAlert: false,
  thresholdMin24k: 26.500,
  thresholdMax24k: 30.500,
  priceAlerts: [],
  priceAlertLogs: [],
  enablePushNotifications: false,
  chartPoints: [28.100, 28.250, 28.150, 28.400, 28.350, 28.450, 28.550],
  qrCodeText: "https://wa.me/96878308991",
  qrCodeLabelEn: "Contact Us",
  qrCodeLabelAr: "تواصل معنا",
  
  factorUae: 3.6725,
  factorSaudi: 3.7500,
  factorKuwait: 0.3070,
  factorSingapore: 1.3400,
  factorIndia: 83.5000,
  visibleCurrencies: ['AED', 'SAR', 'KWD', 'USD'],
  selectedCurrency: 'OMR',
  omrToUsdRate: 2.5974,
  omrToEurRate: 2.4215,
  selectedTheme: 'charcoal-gold',
  makingChargePercent: 2,
  enableBezel: true,
  weightUnit: 'Gram',
  selectedWeightUnits: ['Gram', 'Ounce', 'Tola'],
  mainPurities: ['24K', '21K', '18K'],
  multiCountryList: ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'],
  factorQatar: 3.6400,
  factorBahrain: 0.3760,
  factorOman: 0.3845,
  factorTurkey: 32.5000,
  factorEgypt: 48.2000,
  factorJordan: 0.7090,
  factorUk: 0.7850,
  factorUsa: 1.0000,
  
  slides: [
    {
      img: "/src/assets/images/luxury_jewellery_promo_1783718847781.jpg",
      subEn: "SIGNATURE COLLECTION",
      subAr: "المجموعة التراثية",
      titleEn: "Exquisite Heritage Gold",
      titleAr: "مجموعة التراث الذهبية الفريدة",
      descEn: "Handcrafted masterworks representing centuries of Arabian jewellery craftsmanship.",
      descAr: "روائع مصممة يدوياً تمثل قروناً من الصياغة العربية الأصيلة والفريدة."
    },
    {
      img: "/src/assets/images/luxury_jewellery_promo_2_1783719337001.jpg",
      subEn: "ROYAL DIAMOND SOLITAIRES",
      subAr: "المجوهرات الماسية الملكية",
      titleEn: "Bespoke Bridal Sets",
      titleAr: "أطقم الزفاف الملكية الفاخرة",
      descEn: "Timeless diamond and high-karat gold sets custom designed for your special day.",
      descAr: "أطقم زفاف من الماس والذهب النقي مصممة خصيصاً للحظاتك الملكية الخالدة."
    },
    {
      img: "/src/assets/images/omani_gold_necklace_1783724936418.jpg",
      subEn: "OMANI TRADITIONAL ARTISTRY",
      subAr: "الفن العماني التقليدي",
      titleEn: "The Royal Omani Necklace",
      titleAr: "القلادة العمانية الملكية التراثية",
      descEn: "Handcrafted traditional Omani wedding necklace featuring pristine local heritage design motifs.",
      descAr: "قلادة الزفاف العمانية التقليدية المصنوعة يدوياً بنقوش تراثية أصيلة."
    },
    {
      img: "/src/assets/images/omani_gold_bracelets_1783724949952.jpg",
      subEn: "HERITAGE COUTURE",
      subAr: "فخامة التراث العماني",
      titleEn: "Ornate Traditional Bracelets",
      titleAr: "أساور عمانية تراثية فريدة",
      descEn: "Stunning gold bracelets meticulously engraved with traditional Omani geometry and filigree.",
      descAr: "أساور ذهبية مذهلة منقوشة بدقة عالية بالزخارف والتفاصيل العمانية العريقة."
    },
    {
      img: "/src/assets/images/omani_gold_pendant_1783724962629.jpg",
      subEn: "SOUQ CHIC",
      subAr: "أناقة سوق مطرح",
      titleEn: "Classic Omani Pendant",
      titleAr: "الخنجر والقلادة العمانية الكلاسيكية",
      descEn: "A dramatic heritage gold pendant capturing the iconic architectural beauty of Muttrah.",
      descAr: "قلادة ذهبية تراثية كلاسيكية تجسد الجمال التاريخي العريق لمطرح وسلطنة عمان."
    }
  ]
};

// Convert standard digits to Eastern Arabic numerals (٠-٩) if requested
export function formatArabicNumber(val: string | number, format: 'eastern' | 'western'): string {
  if (val === undefined || val === null) return '';
  const str = String(val);
  if (format === 'western') return str;

  const toEastern: { [key: string]: string } = {
    '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
    '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩'
  };
  return str.replace(/[0-9]/g, m => toEastern[m]);
}

// Helper specifically to convert OMR prices with 3 decimals into Eastern Arabic digits
export function forceArabicEastern(val: string | number): string {
  if (val === undefined || val === null) return '';
  const str = String(val);
  const toEastern: { [key: string]: string } = {
    '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
    '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩'
  };
  return str.replace(/[0-9]/g, m => toEastern[m]);
}
