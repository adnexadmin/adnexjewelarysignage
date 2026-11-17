import React, { useState } from 'react';
import { AppState, Slide } from '../types';
import { GoogleSlidesManager } from './GoogleSlidesManager';
import { GmailManager } from './GmailManager';
import { X, Check, Award, Trash2, Plus, AlertTriangle, RefreshCw, Upload, Download, Bell, Maximize2, Minimize2, Tv, Lock, Eye, EyeOff, Presentation, Mail } from 'lucide-react';

interface AdminPanelProps {
  appState: AppState;
  onApply: (newState: AppState) => void;
  onClose: () => void;
  triggerMockEvent: (type: 'spike' | 'drop') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  appState, 
  onApply, 
  onClose,
  triggerMockEvent 
}) => {
  const [formData, setFormData] = useState<AppState>({ ...appState });
  const [activeTab, setActiveTab] = useState<'general' | 'rates' | 'slides' | 'googleslides' | 'gmail' | 'advanced'>('general');
  const [showAdminPass, setShowAdminPass] = useState(false);

  // Change handlers
  const handleInputChange = (field: keyof AppState, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Slides handlers
  const handleSlideChange = (index: number, slideField: keyof Slide, value: string) => {
    const updatedSlides = [...formData.slides];
    updatedSlides[index] = {
      ...updatedSlides[index],
      [slideField]: value
    };
    setFormData(prev => ({
      ...prev,
      slides: updatedSlides
    }));
  };

  const addSlide = () => {
    const newSlide: Slide = {
      img: "/src/assets/images/luxury_jewellery_promo_1783718847781.jpg",
      subEn: "NEW SIGNATURE ARRIVAL",
      subAr: "وصل حديثاً للتراث",
      titleEn: "Luxury Heritage Motif",
      titleAr: "حلي ذهبي عماني فاخر",
      descEn: "Bespoke high-karat gold crafted beautifully for Modern Jewellery House LLC.",
      descAr: "ذهب نقي عالي العيار صيغ باحترافية تامة لبيت المجوهرات الحديث."
    };
    setFormData(prev => ({
      ...prev,
      slides: [...prev.slides, newSlide]
    }));
  };

  const removeSlide = (idx: number) => {
    if (formData.slides.length <= 1) return;
    setFormData(prev => ({
      ...prev,
      slides: prev.slides.filter((_, i) => i !== idx)
    }));
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const parsed = text.replace(/[\r\n]/g, ',')
                          .split(',')
                          .map(x => parseFloat(x.trim()))
                          .filter(x => !isNaN(x) && x > 0);
      
      if (parsed.length >= 7) {
        const selected7 = parsed.slice(0, 7);
        handleInputChange('chartPoints', selected7);
        alert(`Successfully imported 7 historical gold rates from CSV:\n${selected7.join(', ')} OMR`);
      } else {
        alert(`Invalid CSV. File must contain at least 7 valid gold price numbers.\nFound only: ${parsed.length}`);
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadCSV = () => {
    const daysOfWeekEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const daysOfWeekAr = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    
    const headers = ["Date", "Day (EN)", "Day (AR)", "Price (OMR/Gram)", "Price (USD/Gram)", "Price (USD/Ounce)"];
    
    const rows = formData.chartPoints.map((price, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dateString = d.toISOString().split('T')[0];
      const dayEn = daysOfWeekEn[d.getDay()];
      const dayAr = daysOfWeekAr[d.getDay()];
      
      const usdFactor = formData.usdOmrFactor || 0.385;
      const usdGram = price / usdFactor;
      const usdOunce = usdGram * 31.1034768;
      
      return [
        dateString,
        dayEn,
        dayAr,
        price.toFixed(3),
        usdGram.toFixed(4),
        usdOunce.toFixed(2)
      ];
    });
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(val => `"${val.replace(/"/g, '""')}"`).join(","))
      .join("\n");
      
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `gold_price_history_7_days_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSave = () => {
    let finalFormData = { ...formData };

    if (formData.shopNameLocked) {
      // Keep existing locked shop name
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
    <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 z-50 pointer-events-auto">
      <div className="border border-gold-500/35 rounded-2xl bg-[#0f0f0f] w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="border-b border-gold-500/20 px-6 py-4 flex justify-between items-center bg-gradient-to-r from-gold-950/20 to-transparent">
          <div className="flex items-center space-x-3">
            <Award className="w-5 h-5 text-gold-500 animate-spin-slow" />
            <span className="text-md font-serif font-bold text-gold-300 uppercase tracking-widest">
              ADNEX SIGNAGE SYSTEMS — ADMIN CONTROL CENTER
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 bg-black/40 border border-gold-500/20 rounded-full px-3 py-1">
              <span className={`w-1.5 h-1.5 rounded-full ${appState.lastSynced ? 'bg-emerald-500 animate-pulse shadow-[0_0_6px_#10b981]' : 'bg-amber-500 shadow-[0_0_6px_#f59e0b]'}`} />
              <span className="text-[9px] font-mono font-bold tracking-wider text-gray-300 uppercase">
                Last API Sync: {appState.lastSynced ? new Date(appState.lastSynced).toLocaleTimeString() : 'No API Data'}
              </span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white cursor-pointer focus:outline-none">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-[#141414] border-b border-white/5 text-xs uppercase tracking-wider font-bold">
          <button 
            onClick={() => setActiveTab('general')}
            className={`px-6 py-3 cursor-pointer ${activeTab === 'general' ? 'bg-[#0f0f0f] text-gold-400 border-b-2 border-gold-500' : 'text-gray-400 hover:text-white'}`}
          >
            General & Brand Info
          </button>
          <button 
            onClick={() => setActiveTab('rates')}
            className={`px-6 py-3 cursor-pointer ${activeTab === 'rates' ? 'bg-[#0f0f0f] text-gold-400 border-b-2 border-gold-500' : 'text-gray-400 hover:text-white'}`}
          >
            Live Price Engine
          </button>
          <button 
            onClick={() => setActiveTab('slides')}
            className={`px-6 py-3 cursor-pointer ${activeTab === 'slides' ? 'bg-[#0f0f0f] text-gold-400 border-b-2 border-gold-500' : 'text-gray-400 hover:text-white'}`}
          >
            Slideshow Assets
          </button>
          <button 
            onClick={() => setActiveTab('googleslides')}
            className={`px-6 py-3 cursor-pointer flex items-center space-x-1.5 ${activeTab === 'googleslides' ? 'bg-[#0f0f0f] text-amber-400 border-b-2 border-amber-400' : 'text-gray-400 hover:text-white'}`}
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>Google Slides Signage</span>
          </button>
          <button 
            onClick={() => setActiveTab('gmail')}
            className={`px-6 py-3 cursor-pointer flex items-center space-x-1.5 ${activeTab === 'gmail' ? 'bg-[#0f0f0f] text-red-400 border-b-2 border-red-400' : 'text-gray-400 hover:text-white'}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Gmail Notifications</span>
          </button>
          <button 
            onClick={() => setActiveTab('advanced')}
            className={`px-6 py-3 cursor-pointer ${activeTab === 'advanced' ? 'bg-[#0f0f0f] text-gold-400 border-b-2 border-gold-500' : 'text-gray-400 hover:text-white'}`}
          >
            Advanced Alerts & Tests
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-gray-200">
          
          {/* GENERAL TAB */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div className="border border-white/10 rounded-xl p-4 bg-[#141414]/50 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest flex items-center space-x-2">
                    <Award className="w-4 h-4 text-gold-400" />
                    <span>Company Brand Customization / الهوية التجارية للفرع</span>
                  </h3>
                  {formData.shopNameLocked ? (
                    <span className="text-[10px] bg-red-950/90 text-red-300 border border-red-500/50 px-2.5 py-1 rounded-full font-mono flex items-center space-x-1 font-bold">
                      <Lock className="w-3 h-3 text-red-400" />
                      <span>Shop Name Permanently Locked</span>
                    </span>
                  ) : (
                    <span className="text-[10px] bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 px-2.5 py-1 rounded-full font-mono flex items-center space-x-1 font-bold">
                      <span>✨ 1 One-Time Edit Allowance Remaining</span>
                    </span>
                  )}
                </div>

                {formData.shopNameLocked ? (
                  <div className="bg-red-950/30 border border-red-500/40 rounded-xl p-3 flex items-start space-x-3 text-red-200 text-xs">
                    <Lock className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-red-300">Shop Name Permanently Locked (1/1 One-Time Edit Used)</p>
                      <p className="text-[11px] text-red-200/80 mt-0.5 leading-relaxed">
                        To prevent subscription sharing across multiple jewellery shops, your Shop Name has been permanently locked to this registered account. 
                        For official re-branding or corporate corrections, please contact Adnex Super Admin at <strong className="font-mono text-white">0096878308991</strong>.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-3 flex items-start space-x-3 text-amber-200 text-xs">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-amber-300">One-Time Edit Allowance Notice</p>
                      <p className="text-[11px] text-amber-200/80 mt-0.5 leading-relaxed">
                        Your Shop Name auto-populated from account registration. You may correct or change your Shop Name <strong>strictly ONCE</strong>. 
                        Once you click <strong>Save Settings</strong>, the Shop Name field will become <strong>permanently locked</strong> to prevent multi-store subscription abuse.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                      <span>Company Name (English)</span>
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
                      className={`w-full border rounded px-3 py-1.5 font-serif text-xs focus:outline-none transition-colors ${
                        formData.shopNameLocked 
                          ? 'bg-[#121212] border-red-900/50 text-gray-400 cursor-not-allowed opacity-80' 
                          : 'bg-[#191919] border-white/10 text-white focus:border-gold-500'
                      }`}
                      title={formData.shopNameLocked ? "Shop Name is permanently locked to prevent multi-store subscription abuse" : "You have 1 one-time edit available"}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                      <span>Company Name (Arabic)</span>
                      {formData.shopNameLocked && (
                        <span className="text-[9px] text-red-400 font-mono flex items-center space-x-0.5">
                          <Lock className="w-2.5 h-2.5" />
                          <span>مغلق</span>
                        </span>
                      )}
                    </label>
                    <input 
                      type="text" 
                      value={formData.brandTitleAr} 
                      disabled={formData.shopNameLocked}
                      readOnly={formData.shopNameLocked}
                      onChange={(e) => handleInputChange('brandTitleAr', e.target.value)}
                      className={`w-full border rounded px-3 py-1.5 font-cairo text-xs text-right focus:outline-none transition-colors ${
                        formData.shopNameLocked 
                          ? 'bg-[#121212] border-red-900/50 text-gray-400 cursor-not-allowed opacity-80' 
                          : 'bg-[#191919] border-white/10 text-white focus:border-gold-500'
                      }`}
                      title={formData.shopNameLocked ? "Shop Name is permanently locked to prevent multi-store subscription abuse" : "You have 1 one-time edit available"}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Address & Subheading (English)</label>
                    <input 
                      type="text" 
                      value={formData.brandSubEn} 
                      onChange={(e) => handleInputChange('brandSubEn', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Address & Subheading (Arabic)</label>
                    <input 
                      type="text" 
                      value={formData.brandSubAr} 
                      onChange={(e) => handleInputChange('brandSubAr', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-cairo text-xs text-right focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest border-b border-white/5 pb-1.5 mb-3">
                  Bottom Scrolling Banner Announcements
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Ticker Text Content</label>
                    <textarea 
                      rows={2}
                      value={formData.tickerText} 
                      onChange={(e) => handleInputChange('tickerText', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Business RSS Feed URL</label>
                      <input 
                        type="text" 
                        value={formData.rssFeedUrl} 
                        onChange={(e) => handleInputChange('rssFeedUrl', e.target.value)}
                        className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Numeral Display Format</label>
                      <select 
                        value={formData.arabicNumbersFormat}
                        onChange={(e) => handleInputChange('arabicNumbersFormat', e.target.value)}
                        className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                      >
                        <option value="western">Western / Standard Digits (1, 2, 3...)</option>
                        <option value="eastern">Eastern Arabic Glyphs (٠, ١, ٢...)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RATES TAB */}
          {activeTab === 'rates' && (
            <div className="space-y-4">
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest border-b border-white/5 pb-1.5 mb-3">
                  Spot Pricing & Calculation Factors
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Gold Rate Input Source</label>
                    <select 
                      value={formData.rateSource}
                      onChange={(e) => handleInputChange('rateSource', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                    >
                      <option value="simulated">Simulated Live Fluctuations (Ticker)</option>
                      <option value="api">Live API Sync (gold-api.com)</option>
                      <option value="manual">Completely Manual Override</option>
                    </select>
                    <div className="mt-2 p-1.5 rounded bg-black/30 border border-white/5 flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${appState.lastSynced ? 'bg-emerald-500 animate-pulse shadow-[0_0_6px_#10b981]' : 'bg-amber-500 shadow-[0_0_6px_#f59e0b]'}`} />
                      <div className="flex flex-col">
                        <span className="text-[8px] font-bold uppercase tracking-wider text-gray-400 leading-none">Last API Sync Time</span>
                        <span className="text-[9px] font-mono text-gold-400 font-bold mt-0.5 leading-none">
                          {appState.lastSynced ? new Date(appState.lastSynced).toLocaleString() : 'No API sync recorded yet'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Ounce Spot Price (USD)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={formData.ouncePrice} 
                      onChange={(e) => handleInputChange('ouncePrice', parseFloat(e.target.value) || 0)}
                      disabled={formData.rateSource === 'api'}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none disabled:opacity-45"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">USD to OMR Conversion Factor</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.usdOmrFactor} 
                      onChange={(e) => handleInputChange('usdOmrFactor', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/5">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Active Board Currency</label>
                    <select 
                      value={formData.selectedCurrency || 'OMR'}
                      onChange={(e) => handleInputChange('selectedCurrency', e.target.value)}
                      className="w-full bg-[#191919] border border-gold-500/45 rounded px-3 py-1.5 text-gold-400 font-bold text-xs focus:border-gold-500 focus:outline-none"
                    >
                      <option value="OMR">OMR / ر.ع. (Base)</option>
                      <option value="USD">USD / $ (US Dollar)</option>
                      <option value="EUR">EUR / € (Euro)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">OMR to USD Exchange Rate</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.omrToUsdRate || 2.5974} 
                      onChange={(e) => handleInputChange('omrToUsdRate', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">OMR to EUR Exchange Rate</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.omrToEurRate || 2.4215} 
                      onChange={(e) => handleInputChange('omrToEurRate', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Visual Theme / النمط المرئي</label>
                    <select 
                      value={formData.selectedTheme || 'charcoal-gold'}
                      onChange={(e) => handleInputChange('selectedTheme', e.target.value)}
                      className="w-full bg-[#191919] border border-gold-500/45 rounded px-3 py-1.5 text-gold-400 font-bold text-xs focus:border-gold-500 focus:outline-none"
                    >
                      <option value="charcoal-gold">Luxury Charcoal & Gold (Default)</option>
                      <option value="emerald-gold">Royal Emerald & Gold</option>
                      <option value="crimson-gold">Sultan's Burgundy & Gold</option>
                      <option value="sapphire-gold">Midnight Ocean Sapphire & Gold</option>
                      <option value="obsidian-gold">Sleek Obsidian & Gold</option>
                      <option value="oman-national">🇴🇲 Oman National Day / العيد الوطني العماني</option>
                      <option value="eid-mubarak">🌙 Eid Mubarak Festive / عيد مبارك</option>
                      <option value="wedding-luxury">💍 Luxury Wedding / الزفاف الفاخر</option>
                      <option value="winter-frost">❄️ Winter Frost / شتاء بارد</option>
                      <option value="summer-glow">☀️ Summer Golden Glow / إشراقة الصيف</option>
                      <option value="rose-gold-luxury">🌸 Royal Rose Gold & Velvet / الوردي الملكي الفاخر</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Making Charge Adjustment (%) / تعديل رسوم المصنعية</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        step="0.1"
                        min="0"
                        max="100"
                        value={formData.makingChargePercent !== undefined ? formData.makingChargePercent : 2.0} 
                        onChange={(e) => handleInputChange('makingChargePercent', e.target.value === '' ? '' : parseFloat(e.target.value))}
                        className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none pr-8"
                      />
                      <span className="absolute right-3 top-1.5 text-xs text-gray-400 font-bold">%</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Outer Bezel Frame / إطار الشاشة الخارجي</label>
                    <select 
                      value={formData.enableBezel !== false ? 'true' : 'false'}
                      onChange={(e) => handleInputChange('enableBezel', e.target.value === 'true')}
                      className="w-full bg-[#191919] border border-gold-500/45 rounded px-3 py-1.5 text-gold-400 font-bold text-xs focus:border-gold-500 focus:outline-none"
                    >
                      <option value="true">Show TV Frame Bezel / إظهار إطار الشاشة الخارجي</option>
                      <option value="false">Seamless Fullscreen (No Bezel) / ملء الشاشة بدون إطار خارجي</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Live TV Fullscreen Mode / وضع شاشة العرض الكاملة</label>
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          if (!document.fullscreenElement) {
                            document.documentElement.requestFullscreen();
                          } else {
                            document.exitFullscreen();
                          }
                        } catch (err) {
                          alert("To enter fullscreen, please open the application in a new browser tab or grant permission.");
                        }
                      }}
                      className="w-full bg-gold-600 hover:bg-gold-500 text-black font-extrabold text-xs px-4 py-1.5 rounded flex items-center justify-center space-x-2 transition-all duration-200 shadow-md cursor-pointer h-[30px]"
                    >
                      <Tv className="w-3.5 h-3.5" />
                      <span>Toggle Browser Fullscreen / تشغيل ملء الشاشة</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Base Gram overrides - active and editable anytime */}
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest border-b border-white/5 pb-1.5 mb-3">
                  Base Gold Rates (OMR per Gram) — Editable Anytime
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">24K Base Rate</label>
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
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">22K Base Rate</label>
                    <input 
                      type="number" 
                      step="0.001"
                      value={formData.base22} 
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({ ...prev, rateSource: 'manual', base22: val }));
                      }}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">21K Base Rate</label>
                    <input 
                      type="number" 
                      step="0.001"
                      value={formData.base21} 
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({ ...prev, rateSource: 'manual', base21: val }));
                      }}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">18K Base Rate</label>
                    <input 
                      type="number" 
                      step="0.001"
                      value={formData.base18} 
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        setFormData(prev => ({ ...prev, rateSource: 'manual', base18: val }));
                      }}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* International Factors */}
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest border-b border-white/5 pb-1.5 mb-3">
                  International Exchange Factors (Conversion multiplier per USD/Gram)
                </h3>
                <div className="grid grid-cols-5 gap-3 font-mono">
                  <div>
                    <label className="block text-[9px] text-gray-400 uppercase mb-1">UAE (AED)</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.factorUae} 
                      onChange={(e) => handleInputChange('factorUae', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-gray-400 uppercase mb-1">Saudi (SAR)</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.factorSaudi} 
                      onChange={(e) => handleInputChange('factorSaudi', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-gray-400 uppercase mb-1">Kuwait (KWD)</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.factorKuwait} 
                      onChange={(e) => handleInputChange('factorKuwait', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-gray-400 uppercase mb-1">Singapore (SGD)</label>
                    <input 
                      type="number" 
                      step="0.0001"
                      value={formData.factorSingapore} 
                      onChange={(e) => handleInputChange('factorSingapore', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-gray-400 uppercase mb-1">India (INR)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={formData.factorIndia} 
                      onChange={(e) => handleInputChange('factorIndia', parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* International Currency Visibility Toggle */}
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest border-b border-white/5 pb-1.5 mb-3 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse"></span>
                  <span>Sidebar Currency Card Visibility / اختيار العملات المعروضة في الشريط الجانبي</span>
                </h3>
                <p className="text-xs text-gray-400 mb-3 leading-normal">
                  Select which international gold price comparison cards are displayed in the right-hand sidebar on the main display. At least one selection is recommended to maintain the sidebar's layout.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { id: 'AED', name: 'UAE (AED) / الإمارات', label: 'UAE Dirham' },
                    { id: 'SAR', name: 'Saudi Arabia (SAR) / السعودية', label: 'Saudi Riyal' },
                    { id: 'KWD', name: 'Kuwait (KWD) / الكويت', label: 'Kuwaiti Dinar' },
                    { id: 'SGD', name: 'Singapore (SGD) / سنغافورة', label: 'Singapore Dollar' },
                    { id: 'USD', name: 'USA (USD) / أمريكا', label: 'US Dollar' },
                    { id: 'INR', name: 'India (INR) / الهند', label: 'Indian Rupee' }
                  ].map((country) => {
                    const isVisible = (formData.visibleCurrencies || ['AED', 'SAR', 'KWD', 'SGD', 'USD', 'INR']).includes(country.id);
                    return (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => {
                          const currentList = formData.visibleCurrencies || ['AED', 'SAR', 'KWD', 'SGD', 'USD', 'INR'];
                          let newList;
                          if (currentList.includes(country.id)) {
                            newList = currentList.filter(id => id !== country.id);
                          } else {
                            newList = [...currentList, country.id];
                          }
                          handleInputChange('visibleCurrencies', newList);
                        }}
                        className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all duration-200 cursor-pointer select-none ${
                          isVisible 
                            ? 'bg-gold-950/20 border-gold-500/40 text-gold-200 font-bold' 
                            : 'bg-black/35 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="text-[11px] uppercase tracking-wider">{country.name}</span>
                          <span className="text-[9px] text-gray-500 font-normal">{country.label}</span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isVisible 
                            ? 'border-gold-500 bg-gold-500 text-black' 
                            : 'border-gray-600'
                        }`}>
                          {isVisible && <Check className="w-2.5 h-2.5 stroke-[4px]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SLIDES TAB */}
          {activeTab === 'slides' && (
            <div className="space-y-4">
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-4">
                  <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest">
                    Slideshow Cinematic Assets Management
                  </h3>
                  <button 
                    onClick={addSlide}
                    className="flex items-center space-x-1.5 bg-gold-600 hover:bg-gold-500 text-black px-3 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add New Slide</span>
                  </button>
                </div>

                <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1 no-scrollbar">
                  {formData.slides.map((slide, idx) => (
                    <div key={`admin-slide-${idx}`} className="border-l-2 border-gold-500 pl-4 space-y-2 pt-3 border-t border-white/5 first:border-t-0 first:pt-0">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-bold text-gold-400 block uppercase tracking-wide">
                          Slide {idx + 1}
                        </span>
                        {formData.slides.length > 1 && (
                          <button 
                            onClick={() => removeSlide(idx)}
                            className="flex items-center space-x-1 text-red-400 hover:text-red-300 text-[9px] uppercase font-bold cursor-pointer bg-transparent border-none"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete Slide</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[8.5px] text-gray-400 uppercase tracking-wider">Image Source Path / URL</label>
                          <input 
                            type="text" 
                            value={slide.img} 
                            onChange={(e) => handleSlideChange(idx, 'img', e.target.value)}
                            className="w-full bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[8.5px] text-gray-400 uppercase tracking-wider">Subtitle (EN / AR)</label>
                          <div className="flex space-x-2">
                            <input 
                              type="text" 
                              value={slide.subEn} 
                              onChange={(e) => handleSlideChange(idx, 'subEn', e.target.value)}
                              className="w-1/2 bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-[11px]" 
                              placeholder="Subtitle EN"
                            />
                            <input 
                              type="text" 
                              value={slide.subAr} 
                              onChange={(e) => handleSlideChange(idx, 'subAr', e.target.value)}
                              className="w-1/2 bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-[11px] text-right font-cairo" 
                              placeholder="العنوان الفرعي"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[8.5px] text-gray-400 uppercase tracking-wider">Main Title (EN / AR)</label>
                          <div className="flex space-x-2">
                            <input 
                              type="text" 
                              value={slide.titleEn} 
                              onChange={(e) => handleSlideChange(idx, 'titleEn', e.target.value)}
                              className="w-1/2 bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-[11px]" 
                              placeholder="Title EN"
                            />
                            <input 
                              type="text" 
                              value={slide.titleAr} 
                              onChange={(e) => handleSlideChange(idx, 'titleAr', e.target.value)}
                              className="w-1/2 bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-[11px] text-right font-cairo" 
                              placeholder="العنوان الرئيسي"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[8.5px] text-gray-400 uppercase tracking-wider">Description (EN / AR)</label>
                          <div className="flex space-x-2">
                            <input 
                              type="text" 
                              value={slide.descEn} 
                              onChange={(e) => handleSlideChange(idx, 'descEn', e.target.value)}
                              className="w-1/2 bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-[11px]" 
                              placeholder="Description EN"
                            />
                            <input 
                              type="text" 
                              value={slide.descAr} 
                              onChange={(e) => handleSlideChange(idx, 'descAr', e.target.value)}
                              className="w-1/2 bg-[#191919] border border-white/10 rounded px-2.5 py-1 text-white text-[11px] text-right font-cairo" 
                              placeholder="الوصف التوضيحي"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ADVANCED TAB */}
          {activeTab === 'advanced' && (
            <div className="space-y-4">
              {/* PRICE SUDDEN CHANGE TEST TRIGGERS */}
              <div className="border border-rose-500/25 rounded-xl p-4 bg-rose-950/10">
                <h3 className="text-xs font-bold text-rose-400 uppercase tracking-widest border-b border-rose-500/20 pb-1.5 mb-3 flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse" />
                  <span>Immediate Price Event Testing / اختبار إشعارات تقلب الأسعار</span>
                </h3>
                <p className="text-xs text-gray-300 mb-4 leading-normal">
                  Click the buttons below to manually force an instant, dramatic price spike or drop of 1.5% relative to the baseline price. This immediately launches the premium visual notification overlay to test its animation and Arabic/English layouts.
                </p>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => {
                      onClose();
                      triggerMockEvent('spike');
                    }}
                    className="flex-1 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-700 hover:to-gold-500 text-black font-extrabold py-3 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg shadow-gold-500/10"
                  >
                    Simulate Gold Spike (+1.5% instant shift)
                  </button>
                  <button 
                    onClick={() => {
                      onClose();
                      triggerMockEvent('drop');
                    }}
                    className="flex-1 bg-gradient-to-r from-rose-700 to-rose-600 hover:from-rose-800 hover:to-rose-700 text-white font-extrabold py-3 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg shadow-rose-500/10"
                  >
                    Simulate Gold Drop (-1.5% instant shift)
                  </button>
                </div>
              </div>

              {/* CUSTOM PRICE THRESHOLD ALERTS */}
              <div className="border border-gold-500/25 rounded-xl p-4 bg-gold-950/10">
                <h3 className="text-xs font-bold text-gold-400 uppercase tracking-widest border-b border-gold-500/20 pb-1.5 mb-3 flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-gold-500 animate-pulse" />
                  <span>Custom Price Threshold Alerts / تنبيهات حدود الأسعار الخاصة</span>
                </h3>
                <p className="text-xs text-gray-300 mb-4 leading-normal">
                  Configure custom price limits for 24K Gold. If the market gold price crosses these limits, a flashing on-screen alert notification banner will be displayed on the signage TV dashboard.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 bg-black/40 p-3 rounded-lg border border-white/5">
                    <input 
                      type="checkbox" 
                      id="enableThresholdAlert"
                      checked={formData.enableThresholdAlert} 
                      onChange={(e) => handleInputChange('enableThresholdAlert', e.target.checked)}
                      className="w-4 h-4 text-gold-500 bg-charcoal-900 border-white/10 rounded focus:ring-gold-500 focus:ring-2 cursor-pointer"
                    />
                    <label htmlFor="enableThresholdAlert" className="text-xs font-bold text-gray-200 uppercase tracking-wider cursor-pointer">
                      Enable Custom Price Threshold Alerts / تفعيل تنبيهات حدود الأسعار
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Min 24K Price Limit (OMR/Gram) / الحد الأدنى عيار ٢٤
                      </label>
                      <input 
                        type="number" 
                        step="0.001"
                        value={formData.thresholdMin24k || ''} 
                        onChange={(e) => handleInputChange('thresholdMin24k', parseFloat(e.target.value) || 0)}
                        disabled={!formData.enableThresholdAlert}
                        className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none disabled:opacity-45"
                        placeholder="e.g. 26.500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Max 24K Price Limit (OMR/Gram) / الحد الأقصى عيار ٢٤
                      </label>
                      <input 
                        type="number" 
                        step="0.001"
                        value={formData.thresholdMax24k || ''} 
                        onChange={(e) => handleInputChange('thresholdMax24k', parseFloat(e.target.value) || 0)}
                        disabled={!formData.enableThresholdAlert}
                        className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none disabled:opacity-45"
                        placeholder="e.g. 30.500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECURITY / PASSCODE CONFIGURATION */}
              <div className="border border-gold-500/25 rounded-xl p-4 bg-black/30">
                <h3 className="text-xs font-bold text-gold-400 uppercase tracking-widest border-b border-gold-500/20 pb-1.5 mb-3 flex items-center space-x-2">
                  <Lock className="w-4 h-4 text-gold-500" />
                  <span>Admin Credentials & Security / حساب المسؤول والأمان</span>
                </h3>
                <p className="text-xs text-gray-300 mb-4 leading-normal">
                  View or update the credentials required to access this system administrator control center. Ensure you write down any new values.
                  <br />
                  <span className="text-gold-500/80 font-semibold">
                    عرض وتغيير اسم المستخدم وكلمة المرور الخاصة بلوحة التحكم. يرجى الاحتفاظ بالبيانات الجديدة في مكان آمن.
                  </span>
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Admin Username / اسم المستخدم للمسؤول
                    </label>
                    <input 
                      type="text" 
                      value={formData.adminUser} 
                      onChange={(e) => handleInputChange('adminUser', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                      placeholder="e.g. admin"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Admin Password / كلمة المرور للمسؤول
                    </label>
                    <div className="relative">
                      <input 
                        type={showAdminPass ? "text" : "password"} 
                        value={formData.adminPass} 
                        onChange={(e) => handleInputChange('adminPass', e.target.value)}
                        className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 pr-8 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                        placeholder="e.g. adnex2026"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPass(!showAdminPass)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-1 cursor-pointer"
                        title={showAdminPass ? "Hide password" : "Show password"}
                      >
                        {showAdminPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 7-DAY HISTORY DATA IMPORT & EXPORT */}
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50 grid grid-cols-2 gap-4">
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest mb-1.5">
                      7-Day Price History (OMR csv) / سجل الأسعار لآخر ٧ أيام
                    </h3>
                    <input 
                      type="text" 
                      value={formData.chartPoints.join(', ')} 
                      onChange={(e) => {
                        const pts = e.target.value.split(',').map(x => parseFloat(x.trim()) || 0);
                        handleInputChange('chartPoints', pts);
                      }}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-mono text-xs focus:border-gold-500 focus:outline-none"
                      placeholder="28.10, 28.25, 28.15, 28.40..."
                    />
                    <span className="text-[9px] text-gray-500 mt-1 block">Specify exactly 7 price points comma-separated.</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadCSV}
                    className="mt-3 w-full bg-gold-600/20 hover:bg-gold-600/30 border border-gold-500/35 hover:border-gold-500/60 text-gold-400 font-bold py-2 px-4 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 shadow-md hover:shadow-gold-500/10"
                  >
                    <Download className="w-4 h-4 text-gold-400" />
                    <span>Download CSV History / تحميل سجل الأسعار</span>
                  </button>
                </div>

                <div className="border-2 border-dashed border-gold-500/25 rounded-xl p-3 bg-black/40 text-center relative cursor-pointer hover:border-gold-500/50 transition-colors flex flex-col justify-center min-h-[110px]">
                  <input 
                    type="file" 
                    accept=".csv" 
                    onChange={handleCSVUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center justify-center space-y-1">
                    <Upload className="w-5 h-5 text-gold-400" />
                    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-wider">
                      Import CSV Gold Rates / استيراد الأسعار
                    </span>
                    <span className="text-[8px] text-gray-500">
                      Upload .csv file with 7 comma-separated numbers
                    </span>
                  </div>
                </div>
              </div>

              {/* DYNAMIC QR CONFIG */}
              <div className="border border-white/5 rounded-xl p-4 bg-[#141414]/50">
                <h3 className="text-xs font-bold text-gold-500 uppercase tracking-widest border-b border-white/5 pb-1.5 mb-3">
                  Dynamic Contact QR Configuration / إعداد رمز الـ QR
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">QR Link (WhatsApp, Web, Catalog)</label>
                    <input 
                      type="text" 
                      value={formData.qrCodeText} 
                      onChange={(e) => handleInputChange('qrCodeText', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Label (English)</label>
                    <input 
                      type="text" 
                      value={formData.qrCodeLabelEn} 
                      onChange={(e) => handleInputChange('qrCodeLabelEn', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white text-xs focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Label (Arabic)</label>
                    <input 
                      type="text" 
                      value={formData.qrCodeLabelAr} 
                      onChange={(e) => handleInputChange('qrCodeLabelAr', e.target.value)}
                      className="w-full bg-[#191919] border border-white/10 rounded px-3 py-1.5 text-white font-cairo text-xs text-right focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* GOOGLE SLIDES TAB */}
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

          {/* GMAIL TAB */}
          {activeTab === 'gmail' && (
            <GmailManager
              appState={formData}
              selectedCountry={formData.multiCountryList?.[0] || 'Oman'}
              currencySymbol={formData.selectedCurrency || 'OMR'}
            />
          )}

        </div>

        {/* Footer actions */}
        <div className="border-t border-gold-500/20 p-5 flex justify-between bg-black/60 items-center">
          <span className="text-[10px] text-gray-500 italic">
            Authorized changes will instantly synchronize on apply.
          </span>
          <div className="flex space-x-3">
            <button 
              onClick={onClose}
              className="border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white px-5 py-2 rounded-lg text-xs uppercase font-bold transition-all cursor-pointer focus:outline-none"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center space-x-1 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-700 hover:to-gold-500 text-black font-extrabold px-6 py-2 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg shadow-gold-500/10"
            >
              <Check className="w-4 h-4" />
              <span>Apply & Save Changes</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
