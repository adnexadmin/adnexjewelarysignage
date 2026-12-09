import { AppState } from '../types';
import ladyEditorialVelvetGoldImg from '../assets/images/lady_editorial_velvet_gold_1796809778892.jpg';
import heroGlamorousGoldModelImg from '../assets/images/hero_glamorous_gold_diamond_model_1796805425405.jpg';
import heroDiamondBanglesMaroonImg from '../assets/images/hero_model_diamond_bangles_maroon_1796804431435.jpg';
import emeraldModelNecklaceImg from '../assets/images/emerald_model_necklace_pose_1796805427437.jpg';
import silverAtelierImg from '../assets/images/silver_atelier_999_925_showcase_1796807851581.jpg';
import luxuryWomensWatchImg from '../assets/images/luxury_womens_watch_emerald_gold_1796807866108.jpg';
import modestHeroEmeraldImg from '../assets/images/modest_hero_emerald_abaya_necklace_1796806388587.jpg';
import modestHeroMaroonImg from '../assets/images/modest_hero_maroon_silk_bangles_1796806390314.jpg';
import modestCampaignBridalImg from '../assets/images/modest_campaign_bridal_abaya_1796806394748.jpg';
import bridalEmeraldImg from '../assets/images/bridal_emerald_diamond_set_1796800692462.jpg';
import velvetMaroonJewelryImg from '../assets/images/hero_velvet_maroon_jewelry_1796799007612.jpg';
import diamondSolitaireImg from '../assets/images/diamond_solitaire_rings_1796800692832.jpg';
import bullionBarsImg from '../assets/images/gold_bullion_bars_1796800692761.jpg';
import pearlChokerImg from '../assets/images/pearl_choker_royal_1796800694000.jpg';
import promo1Img from '../assets/images/luxury_jewellery_promo_1783718847781.jpg';
import promo2Img from '../assets/images/luxury_jewellery_promo_2_1783719337001.jpg';
import necklaceImg from '../assets/images/omani_gold_necklace_1783724936418.jpg';
import braceletsImg from '../assets/images/omani_gold_bracelets_1783724949952.jpg';
import pendantImg from '../assets/images/omani_gold_pendant_1783724962629.jpg';

export const DEFAULT_STATE: AppState = {
  adminUser: "admin",
  adminPass: "adnex2026",
  brandTitleEn: "MODERN JEWELLERY HOUSE L.L.C.",
  brandTitleAr: "مودرن جيويلري هاوس ش.م.م",
  initialShopNameEn: "MODERN JEWELLERY HOUSE L.L.C.",
  shopNameLocked: false,
  shopNameEditCount: 0,
  brandSubEn: "Muttrah Souq | Tel: 24711601",
  brandSubAr: "سوق مطرح | هاتف: ٢٤٧١١٦٠١",
  shopLogoUrl: "",
  rateSource: "api",
  arabicNumbersFormat: "western",
  base24: 28.550,
  base22: 26.170,
  base21: 24.980,
  base18: 21.410,
  ouncePrice: 2442.80,
  usdOmrFactor: 0.3850,
  tickerText: "* Live Market Rates Powered by Adnex Solution * Welcome to Modern Jewellery House L.L.C. * Special Offer on 22K Wedding Sets * Transparent 2% Making Charges * Muttrah Souq Branch *",
  rssFeedUrl: "https://news.google.com/rss/search?q=gold+market+business&hl=en-US&gl=US&ceid=US:en",
  enableThresholdAlert: false,
  thresholdMin24k: 26.500,
  thresholdMax24k: 30.500,
  priceAlerts: [],
  priceAlertLogs: [],
  enablePushNotifications: false,
  chartPoints: [28.100, 28.250, 28.150, 28.400, 28.350, 28.450, 28.550],
  qrCodeText: "https://wa.me/96898675132",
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
  selectedTheme: 'royal-emerald',
  makingChargePercent: 2,
  enableBezel: false,
  weightUnit: 'Gram',
  selectedWeightUnits: ['Gram', 'Tola', 'Ounce'],
  mainPurities: ['24K', '22K', '21K', '18K'],
  multiCountryList: ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'],
  signageLangMode: 'auto',
  audioMode: 'quran',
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
      img: ladyEditorialVelvetGoldImg,
      mediaType: 'image',
      code: 'VL-2201',
      subEn: "VELVET MAROON HAUTE COUTURE",
      subAr: "كوتور المخمل العنابي الفاخر",
      titleEn: "22K Gold & Diamond Collar Suite",
      titleAr: "طقم عقد الذهب والألماس عيار ٢٢",
      descEn: "Radiant 22K brushed gold collar necklace paired with carved bangles and solitaire cocktail rings.",
      descAr: "عقد فاخر من الذهب عيار ٢٢ والألماس مع أساور منقوشة وخواتم سوليتير."
    },
    {
      img: heroGlamorousGoldModelImg,
      mediaType: 'image',
      code: 'GL-2240',
      subEn: "SIGNATURE DIAMOND EDITORIAL",
      subAr: "تشكيلة الألماس والذهب الملكية",
      titleEn: "Sculpted 22K Gold & Chandelier Suite",
      titleAr: "طقم الذهب المصقول وأقراط الألماس",
      descEn: "High-fashion diamond chandelier drops, sculpted gold collar, and stacked pavé diamond bangles.",
      descAr: "أقراط ألماس فاخرة مع عقد ذهبي مصقول وأساور مرصعة بالألماس."
    },
    {
      img: heroDiamondBanglesMaroonImg,
      mediaType: 'image',
      code: 'BG-2219',
      subEn: "HERITAGE BANGLES & EMERALDS",
      subAr: "الأساور التراثية وعقود الزمرد",
      titleEn: "Layered 22K Emerald & Gold Bangle Edit",
      titleAr: "أساور الذهب العمانية وعقود الزمرد ٢٢",
      descEn: "Multi-strand 22K gold and emerald necklaces styled with hand-carved Omani bangles.",
      descAr: "عقود متدرجة من الذهب عيار ٢٢ والزمرد مع أساور عمانية منقوشة يدوياً."
    },
    {
      img: emeraldModelNecklaceImg,
      mediaType: 'image',
      code: 'EM-2288',
      subEn: "ROYAL EMERALD ATELIER",
      subAr: "أتيليه الزمرد الملكي",
      titleEn: "Tiered Zambian Emerald & 22K Gold",
      titleAr: "عقد الزمرد الزامبي والذهب عيار ٢٢",
      descEn: "Vivid natural emeralds set in sculpted 22K gold frames with matching royal drop earrings.",
      descAr: "زمرد طبيعي فاخر مرصع بإطارات الذهب عيار ٢٢ مع أقراط ملكية متناسقة."
    },
    {
      img: silverAtelierImg,
      mediaType: 'image',
      code: 'AG-9250',
      subEn: "SILVER ATELIER · 999 & 925",
      subAr: "دار الفضة الخالصة والإسترلينية",
      titleEn: "Fine Silver 999 Bars & Omani 925 Cuffs",
      titleAr: "سبائك الفضة ٩٩٩ وأساور ٩٢٥ العمانية",
      descEn: "Investment-grade 999 Fine Silver bullion paired with hand-engraved Omani 925 Sterling Silver filigree.",
      descAr: "سبائك فضة استثمارية نقية عيار ٩٩٩ مع أساور وخواتم الفضة الإسترلينية العمانية."
    },
    {
      img: luxuryWomensWatchImg,
      mediaType: 'image',
      code: 'HR-7118',
      subEn: "HAUTE HORLOGERIE · JOAILLERIE",
      subAr: "الساعات الفاخرة المرصعة بالألماس",
      titleEn: "18K Gold Diamond-Bezel Timepiece",
      titleAr: "ساعة ذهب ١٨ قيراط مرصعة بالألماس",
      descEn: "Exquisite diamond-set 18K gold dress watches paired with emerald and solitaire tennis bracelets.",
      descAr: "ساعات فاخرة من الذهب عيار ١٨ مرصعة بالألماس وأساور التنس."
    },
    {
      img: modestHeroEmeraldImg,
      mediaType: 'image',
      code: 'EM-2201',
      subEn: "MODEST COUTURE EMERALD ATELIER",
      subAr: "تشكيلة الأناقة المحتشمة بالزمرد",
      titleEn: "22K Emerald & Gold Statement Suite",
      titleAr: "طقم الزمرد والذهب الفاخر عيار ٢٢",
      descEn: "Radiant layered 22K gold and Zambian emerald jewellery styled for Muscat haute joaillerie clientele.",
      descAr: "عقد متدرج من الذهب عيار ٢٢ والزمرد الطبيعي بإطلالة خليجية محتشمة وفاخرة."
    },
    {
      img: modestHeroMaroonImg,
      mediaType: 'image',
      code: 'OM-2409',
      subEn: "ROYAL OMANI BANGLES & FILIGREE",
      subAr: "أساور الصياغة العمانية الملكية",
      titleEn: "22K Carved Bangles & Diamond Cuff",
      titleAr: "أساور ذهب ٢٢ قيراط وسوار الألماس",
      descEn: "Hand-engraved Omani heritage bangles paired with pavé diamond bracelets and filigree gold necklaces.",
      descAr: "أساور عمانية منقوشة يدوياً مع سوار الألماس المرصع وعقد الذهب المصقول."
    },
    {
      img: modestCampaignBridalImg,
      mediaType: 'image',
      code: 'BR-2208',
      subEn: "EID & BRIDAL MODEST COUTURE",
      subAr: "تشكيلة العيد والزفاف الملكي",
      titleEn: "Royal Bridal 22K Gold & Diamond Edit",
      titleAr: "إصدار الزفاف الملكي من الذهب والألماس",
      descEn: "Exquisite bridal choker, chandelier drops, and matching bangles crafted for Eid and royal celebrations.",
      descAr: "طقم زفاف متكامل من الذهب الخالص والألماس للعيد والمناسبات الملكية."
    },
    {
      img: bridalEmeraldImg,
      mediaType: 'image',
      code: 'EM-2214',
      subEn: "BRIDAL EMERALD MACRO",
      subAr: "تفاصيل الزمرد الملكي",
      titleEn: "22K Zambian Emerald & Gold Set",
      titleAr: "طقم الزفاف الذهبي والزمرد الفاخر",
      descEn: "Vivid Zambian emeralds framed by hand-sculpted 22K gold foliage and chandelier drops.",
      descAr: "زمرد طبيعي فاخر مرصع بأوراق الذهب عيار ٢٢ وتفاصيل ملكية ساحرة."
    },
    {
      img: velvetMaroonJewelryImg,
      mediaType: 'image',
      code: 'OM-2418',
      subEn: "ROYAL OMANI FILIGREE",
      subAr: "صياغة عمانية ملكية",
      titleEn: "24K Filigree Collar & Solitaire",
      titleAr: "طقم التراث العماني وخاتم الماس",
      descEn: "Museum-grade Omani filigree gold work paired with a radiant emerald-cut diamond.",
      descAr: "صياغة عمانية دقيقة من الذهب الخالص مع خاتم سوليتير ألماس فاخر."
    },
    {
      img: diamondSolitaireImg,
      mediaType: 'image',
      code: 'DM-1804',
      subEn: "HAUTE JOAILLERIE DIAMONDS",
      subAr: "ألماس السوليتير الفاخر",
      titleEn: "18K Diamond Solitaire Collection",
      titleAr: "مجموعة خواتم السوليتير الألماسية",
      descEn: "Certified GIA emerald, brilliant-round, and oval-cut solitaires set in 18K gold.",
      descAr: "تشكيلة مختارة من خواتم السوليتير المعتمدة من الذهب عيار ١٨."
    },
    {
      img: braceletsImg,
      mediaType: 'image',
      code: 'OM-8752',
      subEn: "MUTTRAH HERITAGE BANGLES",
      subAr: "أساور سوق مطرح",
      titleEn: "Carved 22K Muttrah Gold Bangles",
      titleAr: "أساور عمانية منقوشة عيار ٢٢",
      descEn: "Intricately hand-engraved Omani heritage bangles finished with mirror-bright gold edges.",
      descAr: "أساور ذهبية منقوشة يدوياً بزخارف مطرح العريقة ولمسة عصرية."
    },
    {
      img: bullionBarsImg,
      mediaType: 'image',
      code: 'AU-9999',
      subEn: "PURE INVESTMENT BULLION",
      subAr: "سبائك الاستثمار الخالصة",
      titleEn: "24K 999.9 Gold Bars & Sovereigns",
      titleAr: "سبائك الذهب ٢٤ قيراط والجنيهات",
      descEn: "LBMA-certified 999.9 investment bullion bars and minted gold sovereign coins.",
      descAr: "سبائك ذهبية نقية عيار ٩٩٩.٩ وجنيهات ذهب معتمدة للاستثمار."
    },
    {
      img: pearlChokerImg,
      mediaType: 'image',
      code: 'PR-2210',
      subEn: "ARABIAN GULF PEARLS",
      subAr: "لآلئ الخليج الطبيعية",
      titleEn: "Natural Pearl & 22K Filigree Choker",
      titleAr: "عقد اللؤلؤ الطبيعي والذهب العماني",
      descEn: "Multi-strand Gulf natural pearls anchored by a ruby-set Omani gold medallion clasp.",
      descAr: "خمسة صفوف من اللؤلؤ الخليجي الطبيعي بمشبك ذهبي عماني مطعم بالياقوت."
    },
    {
      img: necklaceImg,
      mediaType: 'image',
      code: 'OM-9160',
      subEn: "HERITAGE WEDDING COLLAR",
      subAr: "القلادة العمانية التراثية",
      titleEn: "The Royal Omani Wedding Necklace",
      titleAr: "القلادة العمانية الملكية للزفاف",
      descEn: "Handcrafted traditional Omani wedding necklace featuring authentic royal motifs.",
      descAr: "قلادة الزفاف العمانية التقليدية المصنوعة يدوياً بنقوش تراثية أصيلة."
    },
    {
      img: pendantImg,
      mediaType: 'image',
      code: 'OM-7512',
      subEn: "SOUQ SIGNATURE PENDANT",
      subAr: "تحفة مطرح الكلاسيكية",
      titleEn: "Classic Omani Heritage Pendant",
      titleAr: "القلادة العمانية الكلاسيكية",
      descEn: "A sculpted heritage gold medallion inspired by centuries of Muttrah artistry.",
      descAr: "قلادة ذهبية تراثية كلاسيكية تجسد الجمال التاريخي لسلطنة عمان."
    },
    {
      img: promo1Img,
      mediaType: 'image',
      code: 'MJ-2401',
      subEn: "SIGNATURE COUTURE",
      subAr: "التشكيلة الذهبية المميزة",
      titleEn: "Exquisite 24K Filigree Suite",
      titleAr: "طقم الذهب الملكي عيار ٢٤",
      descEn: "Handcrafted high-karat Arabian jewellery created for grand celebrations.",
      descAr: "روائع مصممة يدوياً من الذهب الخالص للمناسبات الملكية الكبرى."
    },
    {
      img: promo2Img,
      mediaType: 'image',
      code: 'MJ-2218',
      subEn: "ROYAL BRIDAL SUITE",
      subAr: "أطقم العرائس الماسية",
      titleEn: "Bespoke Bridal Diamond & Gold Set",
      titleAr: "طقم الزفاف الماسي عيار ٢٢",
      descEn: "Timeless diamond and high-karat gold ensembles tailored to perfection.",
      descAr: "أطقم زفاف من الألماس والذهب النقي مصممة بأعلى درجات الإتقان."
    }
  ]
};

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

export function forceArabicEastern(val: string | number): string {
  if (val === undefined || val === null) return '';
  const str = String(val);
  const toEastern: { [key: string]: string } = {
    '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
    '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩'
  };
  return str.replace(/[0-9]/g, m => toEastern[m]);
}
