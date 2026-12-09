import React, { useState } from 'react';
import { AppState, Slide } from '../types';
import { GoogleSlidesManager } from './GoogleSlidesManager';
import { GmailManager } from './GmailManager';
import { PriceAlertManager } from './PriceAlertManager';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';
import { 
  X, 
  Check, 
  Upload, 
  Trash2, 
  Plus, 
  Store, 
  Image as ImageIcon, 
  Percent, 
  Scale, 
  Coins, 
  Globe, 
  Sparkles, 
  Download,
  Lock,
  AlertTriangle,
  Activity,
  Presentation,
  Mail,
  BellRing,
  QrCode,
  Link2,
  ExternalLink
} from 'lucide-react';

interface DirectSettingsPanelProps {
  appState: AppState;
  onApply: (updatedState: AppState) => void;
  onClose: () => void;
}

export const ALL_WEIGHT_UNITS = ['Gram', 'Tola', 'Ounce', 'Pound', 'KG', 'Pavan', 'TT Bar', 'Sovereign'] as const;
export const ALL_PURITY_OPTIONS = ['24K', '22K', '21K', '18K'] as const;
export const GLOBAL_COUNTRIES = [
  'Oman', 'UAE', 'Saudi Arabia', 'Kuwait', 'Qatar', 'Bahrain', 
  'India', 'Pakistan', 'Bangladesh', 'Indonesia', 'Sri Lanka', 'Nepal', 
  'Philippines', 'Vietnam', 'Singapore', 'Turkey', 'Egypt', 'Jordan', 
  'Malaysia', 'Thailand', 'Maldives', 'Kenya', 'USA', 'UK', 'Canada', 
  'Australia', 'Germany', 'France', 'Switzerland', 'South Africa'
];

export function DirectSettingsPanel({
  appState,
  onApply,
  onClose,
}: DirectSettingsPanelProps) {
  const [formData, setFormData] = useState<AppState>({
    ...appState,
    weightUnit: appState.weightUnit || 'Gram',
    selectedWeightUnits: appState.selectedWeightUnits || ['Gram', 'Ounce', 'KG'],
    mainPurities: appState.mainPurities || ['24K', '22K', '21K', '18K'],
    multiCountryList: appState.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'],
    makingChargePercent: appState.makingChargePercent ?? 2,
    priceAlerts: appState.priceAlerts || [],
    priceAlertLogs: appState.priceAlertLogs || [],
  });

  const [activeTab, setActiveTab] = useState<'shop' | 'media' | 'pricing' | 'multicountry' | 'googleslides' | 'gmail' | 'alerts'>('shop');
  const activeAlertCount = (formData.priceAlerts || []).filter(a => a.enabled).length;

  const handleInputChange = (key: keyof AppState, val: any) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  // Logo upload handler
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        handleInputChange('shopLogoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Slideshow photo or video upload handler
  const [newVideoUrl, setNewVideoUrl] = useState('');

  const handleSlideMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isVideo = file.type.startsWith('video/');
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const newSlide: Slide = {
          img: isVideo ? '' : dataUrl,
          mediaType: isVideo ? 'video' : 'image',
          videoUrl: isVideo ? dataUrl : undefined,
          titleEn: isVideo ? "3D Jewellery Showcase Reel" : "Custom Showroom Promotion",
          titleAr: isVideo ? "فيديو عرض المجوهرات الفاخر" : "عروض المعرض الخاصة",
          subEn: isVideo ? "3D MOTION SHOWCASE" : "NEW COLLECTION",
          subAr: isVideo ? "عرض مرئي ثلاثي الأبعاد" : "تشكيلة جديدة",
          descEn: "Explore pristine gold and diamond jewellery masterworks.",
          descAr: "استكشف أحدث ابتكارات وصياغات الذهب والماس."
        };
        handleInputChange('slides', [...formData.slides, newSlide]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddVideoUrl = () => {
    const trimmed = newVideoUrl.trim();
    if (!trimmed) return;
    const newSlide: Slide = {
      img: '',
      mediaType: 'video',
      videoUrl: trimmed,
      titleEn: "3D Luxury Video Showcase",
      titleAr: "عرض فيديو فاخر للمجوهرات",
      subEn: "MOTION COLLECTION",
      subAr: "مجموعة العرض المتحرك",
      descEn: "Automated luxury collection loop on live showroom display.",
      descAr: "عرض فيديو تلقائي لأحدث تصاميم الذهب والماس."
    };
    handleInputChange('slides', [...formData.slides, newSlide]);
    setNewVideoUrl('');
  };

  // Delete slideshow photo
  const handleDeleteSlide = (index: number) => {
    const updated = formData.slides.filter((_, idx) => idx !== index);
    handleInputChange('slides', updated);
  };

  // Update selected purities (freely customizable)
  const handlePurityToggle = (purity: '24K' | '22K' | '21K' | '18K') => {
    const current = formData.mainPurities || ['18K', '21K', '24K'];
    let updated: ('24K' | '22K' | '21K' | '18K')[];
    if (current.includes(purity)) {
      if (current.length === 1) return; // Keep at least 1 purity selected
      updated = current.filter(p => p !== purity);
    } else {
      updated = [...current, purity];
    }
    handleInputChange('mainPurities', updated);
  };

  // Weight unit multi-select toggle
  const handleWeightUnitToggle = (unit: string) => {
    const current = formData.selectedWeightUnits || ['Gram', 'Ounce', 'KG'];
    let updated: string[];
    if (current.includes(unit)) {
      if (current.length === 1) return; // Keep at least 1 unit selected
      updated = current.filter(u => u !== unit);
    } else {
      updated = [...current, unit];
    }
    setFormData(prev => ({
      ...prev,
      weightUnit: updated[0],
      selectedWeightUnits: updated
    }));
  };

  // Flexible Multi-country toggle handler (allows selecting 1, 2, or multiple countries)
  const handleCountryToggle = (country: string) => {
    const current = formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'];
    let updated: string[];
    if (current.includes(country)) {
      if (current.length === 1) return; // Keep at least 1 country selected
      updated = current.filter(c => c !== country);
    } else {
      updated = [...current, country];
    }
    setFormData(prev => ({
      ...prev,
      multiCountryList: updated,
      visibleCurrencies: updated.map(c => {
        if (c === 'UAE') return 'AED';
        if (c === 'Saudi Arabia') return 'SAR';
        if (c === 'Kuwait') return 'KWD';
        if (c === 'Singapore') return 'SGD';
        if (c === 'India') return 'INR';
        if (c === 'USA' || c === 'United States') return 'USD';
        if (c === 'Qatar') return 'QAR';
        if (c === 'Bahrain') return 'BHD';
        if (c === 'Oman') return 'OMR';
        if (c === 'Turkey') return 'TRY';
        if (c === 'Egypt') return 'EGP';
        if (c === 'Jordan') return 'JOD';
        if (c === 'UK' || c === 'United Kingdom') return 'GBP';
        return c;
      })
    }));
  };

  // Update Multi-country selections by index
  const handleMultiCountryChange = (index: number, country: string) => {
    const currentList = [...(formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'])];
    currentList[index] = country;
    setFormData(prev => ({
      ...prev,
      multiCountryList: currentList,
      visibleCurrencies: currentList.map(c => {
        if (c === 'UAE') return 'AED';
        if (c === 'Saudi Arabia') return 'SAR';
        if (c === 'Kuwait') return 'KWD';
        if (c === 'Singapore') return 'SGD';
        if (c === 'India') return 'INR';
        if (c === 'USA' || c === 'United States') return 'USD';
        if (c === 'Qatar') return 'QAR';
        if (c === 'Bahrain') return 'BHD';
        if (c === 'Oman') return 'OMR';
        if (c === 'Turkey') return 'TRY';
        if (c === 'Egypt') return 'EGP';
        if (c === 'Jordan') return 'JOD';
        if (c === 'UK' || c === 'United Kingdom') return 'GBP';
        return c;
      })
    }));
  };

  const normalizeQrUrl = (raw: string): string => {
    const trimmed = (raw || '').trim();
    if (!trimmed) return 'https://wa.me/96878308991';
    if (/^(https?:\/\/|mailto:|tel:|whatsapp:)/i.test(trimmed)) {
      return trimmed;
    }
    if (trimmed.includes('.') && !trimmed.includes(' ')) {
      return `https://${trimmed}`;
    }
    return trimmed;
  };

  const handleSave = () => {
    let finalFormData = {
      ...formData,
      qrCodeText: normalizeQrUrl(formData.qrCodeText),
      qrCodeLabelEn: (formData.qrCodeLabelEn || '').trim() || 'Visit Store',
      qrCodeLabelAr: (formData.qrCodeLabelAr || '').trim() || 'تفضل بزيارتنا',
    };

    if (formData.shopNameLocked) {
      // Preserve existing locked shop name
      finalFormData.brandTitleEn = appState.brandTitleEn;
      finalFormData.brandTitleAr = appState.brandTitleAr;
      finalFormData.shopNameLocked = true;
      finalFormData.shopNameEditCount = 1;
    } else {
      // Check if user edited or is saving shop name for the first time
      const initialName = appState.initialShopNameEn || appState.brandTitleEn;
      const isNameChanged = 
        formData.brandTitleEn.trim() !== initialName.trim() ||
        (appState.brandTitleAr && formData.brandTitleAr.trim() !== appState.brandTitleAr.trim());

      if (isNameChanged || formData.shopNameEditCount === 0) {
        // Lock permanently after this first edit/save!
        finalFormData.shopNameLocked = true;
        finalFormData.shopNameEditCount = 1;
        alert(`🔒 Shop Name updated to "${formData.brandTitleEn}" and PERMANENTLY LOCKED!\n\nTo prevent multi-store subscription sharing abuse, your Shop Name has now been permanently locked to this account.`);
      }
    }

    // Sync to active user account in localStorage if present
    const currentUserId = localStorage.getItem('adnex_current_user_id');
    const storedUsers = JSON.parse(localStorage.getItem('adnex_saas_users') || '[]');
    if (storedUsers.length > 0) {
      const updatedUsers = storedUsers.map((u: any) => {
        if (u.id === currentUserId || u.companyName === appState.brandTitleEn || u.companyName === formData.brandTitleEn) {
          return {
            ...u,
            companyName: finalFormData.brandTitleEn,
            shopNameLocked: true,
            shopNameEditCount: 1
          };
        }
        return u;
      });
      localStorage.setItem('adnex_saas_users', JSON.stringify(updatedUsers));
    }

    onApply(finalFormData);
  };

  return (
    <div className="signage-no-outlines fixed inset-0 bg-black/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 z-50 font-sans">
      <div className="surface-7d-obsidian rounded-3xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden">
        
        {/* HEADER BAR */}
        <div className="bg-[#140D0B] p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_10px_24px_rgba(0,0,0,0.65)]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl surface-7d-well flex items-center justify-center text-[#DFC8A6]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-serif font-black text-gold-300 uppercase tracking-widest">
                Direct Access Settings Panel
              </h2>
              <p className="text-[10px] text-emerald-400 font-mono font-bold">
                Instant Configuration • No Password Prompt Required
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSave}
              className="bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-600 hover:to-gold-500 text-black font-extrabold px-5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-gold-500/20 cursor-pointer flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Apply & Save Settings</span>
            </button>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* TAB NAVIGATION */}
        <div className="flex overflow-x-auto border-b border-white/10 bg-black/60 px-4 pt-2 space-x-2">
          <button
            onClick={() => setActiveTab('shop')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'shop'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Store className="w-4 h-4 text-gold-400" />
            <span>1. Shop & QR Link</span>
          </button>

          <button
            onClick={() => setActiveTab('media')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'media'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-gold-400" />
            <span>2. Logo & Media</span>
          </button>

          <button
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'pricing'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Coins className="w-4 h-4 text-gold-400" />
            <span>3. Rates, Purities & Making Charge</span>
          </button>

          <button
            onClick={() => setActiveTab('multicountry')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'multicountry'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4 text-gold-400" />
            <span>4. Multi-Country Rates</span>
          </button>

          <button
            onClick={() => setActiveTab('googleslides')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'googleslides'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Presentation className="w-4 h-4 text-amber-400" />
            <span>5. Google Slides</span>
          </button>

          <button
            onClick={() => setActiveTab('gmail')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'gmail'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Mail className="w-4 h-4 text-red-400" />
            <span>6. Gmail Notifications</span>
          </button>

          <button
            onClick={() => setActiveTab('alerts')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-2 border-t border-x shrink-0 whitespace-nowrap ${
              activeTab === 'alerts'
                ? 'bg-charcoal-900 border-gold-500/50 text-gold-300'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <BellRing className="w-4 h-4 text-emerald-400" />
            <span>7. Price Alerts</span>
            {activeAlertCount > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-mono font-black">
                {activeAlertCount}
              </span>
            )}
          </button>
        </div>

        {/* TAB BODY CONTENTS */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-charcoal-950">
          
          {/* TAB 1: SHOP NAME & SUBTITLE */}
          {activeTab === 'shop' && (
            <div className="space-y-6">
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2 gap-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
                    <Store className="w-4 h-4" />
                    <span>Showroom Brand Titles (Supports Dual-Language En & Ar)</span>
                  </h3>
                  {formData.shopNameLocked ? (
                    <span className="text-[10px] bg-red-950/90 text-red-300 border border-red-500/50 px-3 py-1 rounded-full font-mono flex items-center space-x-1 font-bold shrink-0">
                      <Lock className="w-3 h-3 text-red-400" />
                      <span>Shop Name Permanently Locked</span>
                    </span>
                  ) : (
                    <span className="text-[10px] bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 px-3 py-1 rounded-full font-mono flex items-center space-x-1 font-bold shrink-0">
                      <span>✨ 1 One-Time Edit Allowance Remaining</span>
                    </span>
                  )}
                </div>

                {formData.shopNameLocked ? (
                  <div className="bg-red-950/30 border border-red-500/40 rounded-xl p-3.5 flex items-start space-x-3 text-red-200 text-xs">
                    <Lock className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-red-300">Shop Name Permanently Locked (1/1 Edit Used)</p>
                      <p className="text-[11px] text-red-200/80 mt-0.5 leading-relaxed">
                        To prevent subscription sharing across multiple jewellery shops, your Shop Name has been permanently locked to this account. 
                        For official corporate re-branding, please contact Adnex Super Admin at <strong className="font-mono text-white">0096878308991</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-3.5 flex items-start space-x-3 text-amber-200 text-xs">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-amber-300">One-Time Edit Allowance Notice</p>
                      <p className="text-[11px] text-amber-200/80 mt-0.5 leading-relaxed">
                        Your Shop Name auto-populated from your registration. You may correct or adjust your Shop Name <strong>strictly ONCE</strong>. 
                        Once you apply & save settings, the Shop Name field will become <strong>permanently locked</strong> to stop subscription abuse.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1 flex items-center justify-between">
                      <span>Shop Name (English)</span>
                      {formData.shopNameLocked && (
                        <span className="text-[9px] text-red-400 font-mono flex items-center space-x-0.5">
                          <Lock className="w-2.5 h-2.5" />
                          <span>LOCKED</span>
                        </span>
                      )}
                    </label>
                    <input 
                      type="text"
                      value={formData.brandTitleEn}
                      disabled={formData.shopNameLocked}
                      readOnly={formData.shopNameLocked}
                      onChange={(e) => handleInputChange('brandTitleEn', e.target.value)}
                      className={`w-full border rounded-xl px-3.5 py-2 text-sm font-serif font-bold focus:outline-none transition-colors ${
                        formData.shopNameLocked 
                          ? 'bg-[#121212] border-red-900/50 text-gray-400 cursor-not-allowed opacity-80' 
                          : 'bg-[#181818] border-white/15 text-white focus:border-gold-500'
                      }`}
                      title={formData.shopNameLocked ? "Shop Name is permanently locked to prevent multi-store subscription abuse" : "You have 1 one-time edit available"}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1 flex items-center justify-between">
                      <span>اسم المحل (بالعربية)</span>
                      {formData.shopNameLocked && (
                        <span className="text-[9px] text-red-400 font-mono flex items-center space-x-0.5">
                          <Lock className="w-2.5 h-2.5" />
                          <span>مغلق</span>
                        </span>
                      )}
                    </label>
                    <input 
                      type="text"
                      dir="rtl"
                      value={formData.brandTitleAr}
                      disabled={formData.shopNameLocked}
                      readOnly={formData.shopNameLocked}
                      onChange={(e) => handleInputChange('brandTitleAr', e.target.value)}
                      className={`w-full border rounded-xl px-3.5 py-2 text-sm font-cairo font-bold focus:outline-none transition-colors ${
                        formData.shopNameLocked 
                          ? 'bg-[#121212] border-red-900/50 text-gray-400 cursor-not-allowed opacity-80' 
                          : 'bg-[#181818] border-white/15 text-white focus:border-gold-500'
                      }`}
                      title={formData.shopNameLocked ? "Shop Name is permanently locked to prevent multi-store subscription abuse" : "You have 1 one-time edit available"}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                      Showroom Subtitle / Location (English)
                    </label>
                    <input 
                      type="text"
                      value={formData.brandSubEn}
                      onChange={(e) => handleInputChange('brandSubEn', e.target.value)}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-gray-200 focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1 text-right">
                      عنوان الفرع / الهاتف (بالعربية)
                    </label>
                    <input 
                      type="text"
                      dir="rtl"
                      value={formData.brandSubAr}
                      onChange={(e) => handleInputChange('brandSubAr', e.target.value)}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-gray-200 font-cairo focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* STORE WEBSITE & SOCIAL MEDIA QR CODE CONFIGURATION */}
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2 gap-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
                    <QrCode className="w-4 h-4" />
                    <span>Store Website / Social Media Link & Signage QR Code</span>
                  </h3>
                  <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-0.5 rounded-lg">
                    Live Signage QR Sync
                  </span>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Enter your showroom website URL, online catalog, or social media profile link (Instagram, WhatsApp, TikTok, Facebook, Google Maps). The QR code on your live digital signage display updates automatically when saved.
                </p>

                {/* Quick Link Channel Presets */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1">
                    Quick Presets:
                  </span>
                  {[
                    {
                      name: 'Store Website',
                      url: 'https://yourjewellery.com',
                      labelEn: 'Visit Website',
                      labelAr: 'زيارة الموقع',
                    },
                    {
                      name: 'Instagram',
                      url: 'https://instagram.com/yourjewellery',
                      labelEn: 'Follow Instagram',
                      labelAr: 'تابعنا إنستغرام',
                    },
                    {
                      name: 'WhatsApp',
                      url: 'https://wa.me/96878308991',
                      labelEn: 'Contact Us',
                      labelAr: 'تواصل معنا',
                    },
                    {
                      name: 'TikTok',
                      url: 'https://tiktok.com/@yourjewellery',
                      labelEn: 'Watch TikTok',
                      labelAr: 'تابعنا تيك توك',
                    },
                    {
                      name: 'Google Maps',
                      url: 'https://maps.google.com/?q=Muttrah+Souq+Muscat',
                      labelEn: 'Find Showroom',
                      labelAr: 'موقع المعرض',
                    },
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          qrCodeText: preset.url,
                          qrCodeLabelEn: preset.labelEn,
                          qrCodeLabelAr: preset.labelAr,
                        }));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#181818] hover:bg-gold-500/15 border border-white/10 hover:border-gold-500/40 text-[10px] font-bold text-gray-200 hover:text-gold-300 transition-all cursor-pointer"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-1">
                  {/* Left Inputs (8 cols) */}
                  <div className="md:col-span-8 space-y-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1 flex items-center justify-between">
                        <span className="flex items-center space-x-1.5">
                          <Link2 className="w-3.5 h-3.5 text-gold-400" />
                          <span>Store Website URL or Social Media Profile Link</span>
                        </span>
                        {formData.qrCodeText?.trim() && (
                          <a
                            href={normalizeQrUrl(formData.qrCodeText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-gold-400 hover:text-gold-300 font-mono inline-flex items-center space-x-1"
                          >
                            <span>Test Link</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </label>
                      <input
                        type="url"
                        value={formData.qrCodeText || ''}
                        onChange={(e) => handleInputChange('qrCodeText', e.target.value)}
                        onBlur={() => {
                          if (formData.qrCodeText?.trim()) {
                            handleInputChange('qrCodeText', normalizeQrUrl(formData.qrCodeText));
                          }
                        }}
                        placeholder="https://instagram.com/yourstore or https://yourstore.com"
                        className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-gold-200 font-mono focus:border-gold-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                          QR Display Label (English)
                        </label>
                        <input
                          type="text"
                          value={formData.qrCodeLabelEn || ''}
                          onChange={(e) => handleInputChange('qrCodeLabelEn', e.target.value)}
                          placeholder="e.g. Visit Website"
                          className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:border-gold-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1 text-right">
                          عنوان رمز الاستجابة (بالعربية)
                        </label>
                        <input
                          type="text"
                          dir="rtl"
                          value={formData.qrCodeLabelAr || ''}
                          onChange={(e) => handleInputChange('qrCodeLabelAr', e.target.value)}
                          placeholder="مثال: زيارة الموقع"
                          className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white font-cairo focus:border-gold-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Live QR Preview (4 cols) */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center surface-7d-well rounded-2xl p-4 text-center space-y-2">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#C8AD88]">
                      Signage QR Preview
                    </span>
                    <div className="p-2.5 bg-[#0b0b0b] rounded-xl relative shadow-[0_12px_28px_rgba(0,0,0,0.75)]">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=c8ad88&bgcolor=0b0b0b&data=${encodeURIComponent(
                          normalizeQrUrl(formData.qrCodeText || '')
                        )}`}
                        alt="Live Store QR Preview"
                        className="w-24 h-24 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="w-full leading-tight">
                      <p className="text-[11px] font-bold text-gold-300 uppercase tracking-wider truncate">
                        {formData.qrCodeLabelEn || 'Contact Us'}
                      </p>
                      <p className="text-[10px] font-cairo font-bold text-gray-300 truncate" dir="rtl">
                        {formData.qrCodeLabelAr || 'تواصل معنا'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LOGO & MEDIA UPLOAD */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              {/* CUSTOM SHOWROOM LOGO UPLOAD (EXCLUSIVELY FOR SHOWROOM TV DISPLAY HEADER) */}
              <div className="bg-[#121212] signage-7d-card p-5 rounded-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-extrabold text-[#DFC8A6] uppercase tracking-widest">
                      Custom Showroom TV Logo (Client Store Branding)
                    </h3>
                    <p className="text-[10px] text-gray-400">
                      Applies exclusively to this showroom&apos;s Live TV Signage Header — official ADNEX Landing Page &amp; Splash branding remains unchanged.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full surface-7d-well text-[10px] font-mono text-[#DFC8A6]">
                      {formData.shopLogoUrl && !formData.shopLogoUrl.includes('app_gold_logo')
                        ? 'Custom Shop Logo Active'
                        : 'Using Default ADNEX Crest'}
                    </span>
                    {formData.shopLogoUrl && !formData.shopLogoUrl.includes('app_gold_logo') && (
                      <button
                        type="button"
                        onClick={() => handleInputChange('shopLogoUrl', '')}
                        className="px-3 py-1 rounded-full pill-7d-extruded text-[10px] font-bold text-[#DFC8A6] cursor-pointer"
                      >
                        Reset to Default
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative w-24 h-24 rounded-2xl surface-7d-well p-3 flex items-center justify-center shrink-0">
                    {formData.shopLogoUrl && !formData.shopLogoUrl.includes('app_gold_logo') ? (
                      <>
                        <img
                          src={formData.shopLogoUrl}
                          alt="Custom Showroom TV Logo"
                          style={{ background: 'transparent', border: 'none', borderRadius: 0 }}
                          className="max-w-full max-h-full object-contain bg-transparent border-0 rounded-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
                        />
                        <button
                          type="button"
                          onClick={() => handleInputChange('shopLogoUrl', '')}
                          className="absolute top-1.5 right-1.5 bg-rose-600 text-white p-1 rounded-full text-xs cursor-pointer"
                          title="Remove custom showroom logo"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </>
                    ) : (
                      <AdnexGoldEmblem className="w-16 h-16 drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]" />
                    )}
                  </div>

                  <div className="flex-1 space-y-2.5 min-w-0">
                    <label className="btn-champagne-bronze font-extrabold px-4 py-2.5 rounded-full text-xs uppercase tracking-wider cursor-pointer inline-flex items-center space-x-2">
                      <Upload className="w-4 h-4" />
                      <span>Upload Showroom Logo (PNG / SVG)</span>
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                    <input
                      type="url"
                      placeholder="Or paste transparent showroom PNG / SVG logo URL..."
                      value={
                        formData.shopLogoUrl && !formData.shopLogoUrl.includes('app_gold_logo')
                          ? formData.shopLogoUrl
                          : ''
                      }
                      onChange={(e) => handleInputChange('shopLogoUrl', e.target.value)}
                      className="w-full surface-7d-well rounded-xl px-3.5 py-2 text-xs text-[#F5F3EF] placeholder:text-gray-500"
                    />
                    <p className="text-[10px] text-gray-400">
                      Displays as a clean, borderless transparent sticker inside your showroom TV header (e.g. Modern Jewellery House L.L.C.).
                    </p>
                  </div>
                </div>
              </div>

              {/* SLIDESHOW PHOTOS & VIDEOS UPLOAD */}
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
                <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-2 gap-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest">
                    Slideshow Photos &amp; 3D Videos ({formData.slides.length} Items)
                  </h3>

                  <label className="bg-gold-600/30 hover:bg-gold-600/50 border border-gold-500/40 text-gold-300 font-bold px-3 py-1.5 rounded-lg text-xs uppercase cursor-pointer flex items-center space-x-1.5">
                    <Plus className="w-4 h-4" />
                    <span>Upload Photo / Video</span>
                    <input type="file" accept="image/*,video/*" onChange={handleSlideMediaUpload} className="hidden" />
                  </label>
                </div>

                {/* Add External Video URL (MP4/WebM) */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="Paste MP4 / WebM video URL for 3D jewellery showcase..."
                    className="flex-1 bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:border-gold-500 focus:outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddVideoUrl}
                    className="px-4 py-2 bg-gold-500 hover:bg-gold-400 text-black font-extrabold rounded-xl text-xs uppercase tracking-wider cursor-pointer shrink-0"
                  >
                    + Add Video Slide
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {formData.slides.map((slide, idx) => (
                    <div key={idx} className="relative group bg-black rounded-xl overflow-hidden border border-white/10 p-2">
                      {slide.mediaType === 'video' && slide.videoUrl ? (
                        <video
                          src={slide.videoUrl}
                          muted
                          loop
                          autoPlay
                          playsInline
                          className="w-full h-28 object-cover rounded-lg bg-black"
                        />
                      ) : (
                        <img src={slide.img} alt={slide.titleEn} className="w-full h-28 object-cover rounded-lg" referrerPolicy="no-referrer" />
                      )}
                      <div className="mt-2 text-left">
                        <p className="text-xs font-bold text-white truncate">{slide.titleEn}</p>
                        <p className="text-[10px] text-gray-400 font-cairo truncate">{slide.titleAr}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteSlide(idx)}
                        className="absolute top-3 right-3 bg-rose-600 hover:bg-rose-500 text-white p-1.5 rounded-lg shadow cursor-pointer opacity-90 group-hover:opacity-100"
                        title="Delete media item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRICING, MAKING CHARGE & WEIGHT UNIT */}
          {activeTab === 'pricing' && (
            <div className="space-y-6">
              
              {/* MAKING CHARGE % (0% - 10%) */}
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-3">
                <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest border-b border-white/10 pb-2 flex items-center space-x-2">
                  <Percent className="w-4 h-4" />
                  <span>Making Charge Percentage (0% to 10%)</span>
                </h3>

                <div className="flex items-center space-x-6">
                  <input 
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={formData.makingChargePercent ?? 2}
                    onChange={(e) => handleInputChange('makingChargePercent', parseFloat(e.target.value))}
                    className="w-full accent-gold-500 h-2 bg-black rounded-lg cursor-pointer"
                  />
                  <div className="bg-gold-500 text-black font-black font-mono text-xl px-4 py-1.5 rounded-xl shrink-0">
                    {formData.makingChargePercent ?? 2}%
                  </div>
                </div>
              </div>

              {/* FLEXIBLE WEIGHT UNIT SELECTION (MULTI-SELECT) */}
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
                    <Scale className="w-4 h-4" />
                    <span>Flexible Weight Unit Selection (Multi-Select)</span>
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono">
                    Active Units: {(formData.selectedWeightUnits || [formData.weightUnit || 'Gram']).join(', ')}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 leading-normal">
                  Select one or multiple weight units to display simultaneously on your live display (e.g. Gram, Ounce, Pavan, Tola, KG, TT Bar, Sovereign).
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-1">
                  {ALL_WEIGHT_UNITS.map(unit => {
                    const selectedList = formData.selectedWeightUnits || [formData.weightUnit || 'Gram'];
                    const isSelected = selectedList.includes(unit);
                    return (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => handleWeightUnitToggle(unit)}
                        className={`p-3 rounded-xl border text-xs font-extrabold uppercase transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                          isSelected
                            ? 'bg-gold-500 text-black border-gold-400 shadow-md font-black'
                            : 'bg-[#181818] border-white/10 text-gray-300 hover:border-gold-500/40'
                        }`}
                      >
                        <div className="flex items-center space-x-1">
                          <span>{unit}</span>
                          {isSelected && <Check className="w-3 h-3 text-black stroke-[3px]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RATE SYNC & CALCULATION MODE */}
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
                    <Activity className="w-4 h-4" />
                    <span>Gold Price Rate Sync Source</span>
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono uppercase bg-black/40 px-2 py-1 rounded border border-white/10">
                    Mode: {formData.rateSource || 'api'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => handleInputChange('rateSource', 'api')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.rateSource === 'api'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                        : 'bg-[#181818] border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <div className="text-xs uppercase font-extrabold flex items-center justify-between">
                      <span>Live API Sync</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Automatic real-time market gold price auto-refreshes.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleInputChange('rateSource', 'simulated')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.rateSource === 'simulated'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                        : 'bg-[#181818] border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <div className="text-xs uppercase font-extrabold flex items-center justify-between">
                      <span>Simulated Ticker</span>
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Realistic live tick fluctuations over base market price.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleInputChange('rateSource', 'manual')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.rateSource === 'manual'
                        ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-bold'
                        : 'bg-[#181818] border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <div className="text-xs uppercase font-extrabold flex items-center justify-between">
                      <span>Manual Override</span>
                      <span className="w-2 h-2 rounded-full bg-gold-400" />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Strict manual pricing set directly by the shop owner.</p>
                  </button>
                </div>
              </div>

              {/* MAIN COUNTRY RATES (CUSTOMIZABLE PURITIES) */}
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
                    <Coins className="w-4 h-4" />
                    <span>Main Country Rates (Customizable Purities)</span>
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono">
                    Active: {(formData.mainPurities || ['18K', '21K', '24K']).join(', ')}
                  </span>
                </div>

                {/* Purity selector chips */}
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-400 uppercase font-bold">Select Active Purities:</span>
                  {ALL_PURITY_OPTIONS.map(purity => {
                    const isSelected = (formData.mainPurities || ['18K', '21K', '24K']).includes(purity as any);
                    return (
                      <button
                        key={purity}
                        type="button"
                        onClick={() => handlePurityToggle(purity as any)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center space-x-1 ${
                          isSelected
                            ? 'bg-emerald-500 text-black font-black'
                            : 'bg-[#181818] text-gray-400 border border-white/10 hover:border-white/30'
                        }`}
                      >
                        <span>{purity}</span>
                        {isSelected && <Check className="w-3 h-3 text-black stroke-[3px]" />}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                      24K Gold Rate (OMR/Gram)
                    </label>
                    <input 
                      type="number"
                      step="0.001"
                      value={formData.base24}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({
                          ...prev,
                          rateSource: 'manual',
                          base24: val,
                          base22: parseFloat((val * (22/24)).toFixed(3)),
                          base21: parseFloat((val * (21/24)).toFixed(3)),
                          base18: parseFloat((val * (18/24)).toFixed(3))
                        }));
                      }}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-gold-400 font-mono font-bold focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                      22K Gold Rate (OMR/Gram)
                    </label>
                    <input 
                      type="number"
                      step="0.001"
                      value={formData.base22}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({ ...prev, rateSource: 'manual', base22: val }));
                      }}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-gold-400 font-mono font-bold focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                      21K Gold Rate (OMR/Gram)
                    </label>
                    <input 
                      type="number"
                      step="0.001"
                      value={formData.base21}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({ ...prev, rateSource: 'manual', base21: val }));
                      }}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-gold-400 font-mono font-bold focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-300 uppercase mb-1">
                      18K Gold Rate (OMR/Gram)
                    </label>
                    <input 
                      type="number"
                      step="0.001"
                      value={formData.base18}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({ ...prev, rateSource: 'manual', base18: val }));
                      }}
                      className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm text-gold-400 font-mono font-bold focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: FLEXIBLE MULTI-COUNTRY RATES DISPLAY */}
          {activeTab === 'multicountry' && (
            <div className="space-y-6">
              <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/10 pb-2.5 gap-2">
                  <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
                    <Globe className="w-4 h-4" />
                    <span>Flexible Multi-Country Rates Display</span>
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono bg-black/40 px-2.5 py-1 rounded-lg border border-white/5">
                    Selected ({ (formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA']).length }): { (formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA']).join(', ') }
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 leading-normal">
                  Full flexibility: choose 1 country, compare 2 countries, or add multiple countries to display on your live international rates signage panel.
                </p>

                {/* Country Quick-Toggle Grid */}
                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-gold-300">
                    Quick Toggle Global Countries:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    {GLOBAL_COUNTRIES.map((c) => {
                      const activeList = formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'];
                      const isSelected = activeList.includes(c);
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => handleCountryToggle(c)}
                          className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-gold-500 text-black border-gold-400 shadow-md font-extrabold'
                              : 'bg-[#181818] border-white/10 text-gray-300 hover:border-gold-500/40'
                          }`}
                        >
                          <span className="truncate">{c}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-black stroke-[3px] shrink-0 ml-1" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Re-order or Adjust Slots */}
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-gold-300">
                      Active Country Slots ({ (formData.multiCountryList || []).length })
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const current = formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'];
                        const unselected = GLOBAL_COUNTRIES.find(gc => !current.includes(gc)) || 'Qatar';
                        setFormData(prev => ({
                          ...prev,
                          multiCountryList: [...current, unselected]
                        }));
                      }}
                      className="px-3 py-1 rounded-lg bg-gold-500/20 text-gold-300 hover:bg-gold-500/30 border border-gold-500/30 text-[10px] font-extrabold uppercase flex items-center space-x-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Country Slot</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {(formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA']).map((country, idx) => (
                      <div key={idx} className="bg-[#181818] border border-white/10 rounded-xl p-3 flex flex-col justify-between space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-bold uppercase text-gold-300">
                            Slot #{idx + 1}
                          </label>
                          {(formData.multiCountryList || []).length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const current = formData.multiCountryList || ['UAE', 'Saudi Arabia', 'Kuwait', 'USA'];
                                const updated = current.filter((_, i) => i !== idx);
                                setFormData(prev => ({ ...prev, multiCountryList: updated }));
                              }}
                              className="text-rose-400 hover:text-rose-300 text-[10px] flex items-center space-x-0.5 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                        <select
                          value={country}
                          onChange={(e) => handleMultiCountryChange(idx, e.target.value)}
                          className="w-full bg-black border border-white/15 rounded-lg p-2 text-xs font-bold text-white focus:border-gold-500 focus:outline-none cursor-pointer"
                        >
                          {GLOBAL_COUNTRIES.map(c => (
                            <option key={c} value={c} className="bg-black text-white">
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: GOOGLE SLIDES DIGITAL SIGNAGE */}
          {activeTab === 'googleslides' && (
            <GoogleSlidesManager
              appState={formData}
              onUpdateState={(updates) => {
                setFormData(prev => ({ ...prev, ...updates }));
              }}
              selectedCountry={formData.multiCountryList?.[0] || 'Oman'}
              currencySymbol={formData.selectedCurrency || 'OMR'}
            />
          )}

          {/* TAB 6: GMAIL NOTIFICATIONS */}
          {activeTab === 'gmail' && (
            <GmailManager
              appState={formData}
              selectedCountry={formData.multiCountryList?.[0] || 'Oman'}
              currencySymbol={formData.selectedCurrency || 'OMR'}
            />
          )}

          {/* TAB 7: PRICE MILESTONE ALERTS */}
          {activeTab === 'alerts' && (
            <PriceAlertManager
              appState={formData}
              onUpdateState={(updates) => {
                setFormData(prev => ({ ...prev, ...updates }));
              }}
            />
          )}

        </div>
      </div>
    </div>
  );
}
