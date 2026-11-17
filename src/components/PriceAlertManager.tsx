import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BellRing,
  BellOff,
  Check,
  Plus,
  Trash2,
  TrendingUp,
  TrendingDown,
  Volume2,
  VolumeX,
  Send,
  Tv,
  AlertTriangle,
  RefreshCw,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AppState,
  PriceAlertAsset,
  PriceAlertCondition,
  PriceAlertNotifyMode,
  PriceAlertRule,
  PriceNotification,
} from '../types';
import {
  formatAlertPrice,
  getAssetDecimals,
  getAssetDisplayName,
  getLiveAssetPrice,
  getPushPermissionStatus,
  playAlertChime,
  PushPermissionStatus,
  requestPushPermission,
  sendBrowserPushNotification,
} from '../lib/priceAlerts';

interface PriceAlertManagerProps {
  appState: AppState;
  onUpdateState: (updates: Partial<AppState>) => void;
  onTestVisualAlert?: (notification: PriceNotification) => void;
}

const ASSET_OPTIONS: { value: PriceAlertAsset; label: string; short: string }[] = [
  { value: '24K', label: '24K Pure Gold (Gram)', short: '24K' },
  { value: '22K', label: '22K Jewellery Gold (Gram)', short: '22K' },
  { value: '21K', label: '21K Heritage Gold (Gram)', short: '21K' },
  { value: '18K', label: '18K Designer Gold (Gram)', short: '18K' },
  { value: 'OUNCE_USD', label: 'Global Spot Gold (Troy Ounce USD)', short: 'XAU/oz' },
];

export function PriceAlertManager({
  appState,
  onUpdateState,
  onTestVisualAlert,
}: PriceAlertManagerProps) {
  const defaultCurrency = appState.selectedCurrency || 'OMR';

  const [pushStatus, setPushStatus] = useState<PushPermissionStatus>(() =>
    getPushPermissionStatus()
  );
  const [feedbackMsg, setFeedbackMsg] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  // Builder state
  const [label, setLabel] = useState('');
  const [asset, setAsset] = useState<PriceAlertAsset>('24K');
  const [condition, setCondition] = useState<PriceAlertCondition>('above');
  const [currency, setCurrency] = useState<'OMR' | 'USD' | 'EUR'>(defaultCurrency);
  const [targetPriceInput, setTargetPriceInput] = useState<string>(() => {
    const live = getLiveAssetPrice(appState, '24K', defaultCurrency);
    const decimals = getAssetDecimals('24K', defaultCurrency);
    return (live * 1.01).toFixed(decimals);
  });
  const [notifyMode, setNotifyMode] = useState<PriceAlertNotifyMode>('both');
  const [repeatMode, setRepeatMode] = useState<'once' | 'cooldown'>('once');
  const [cooldownMinutes, setCooldownMinutes] = useState<number>(5);
  const [playSound, setPlaySound] = useState<boolean>(true);

  useEffect(() => {
    setPushStatus(getPushPermissionStatus());
  }, []);

  const effectiveCurrency: 'OMR' | 'USD' | 'EUR' =
    asset === 'OUNCE_USD' ? 'USD' : currency;

  const currentLivePrice = useMemo(
    () => getLiveAssetPrice(appState, asset, effectiveCurrency),
    [appState, asset, effectiveCurrency]
  );

  const showFeedback = (
    type: 'success' | 'error' | 'info',
    text: string
  ) => {
    setFeedbackMsg({ type, text });
    setTimeout(() => {
      setFeedbackMsg((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const handleAssetSelect = (nextAsset: PriceAlertAsset) => {
    setAsset(nextAsset);
    const nextCurrency = nextAsset === 'OUNCE_USD' ? 'USD' : currency;
    const live = getLiveAssetPrice(appState, nextAsset, nextCurrency);
    const decimals = getAssetDecimals(nextAsset, nextCurrency);
    const suggested =
      condition === 'above' ? live * 1.01 : live * 0.99;
    setTargetPriceInput(suggested.toFixed(decimals));
  };

  const handleCurrencyChange = (nextCurrency: 'OMR' | 'USD' | 'EUR') => {
    setCurrency(nextCurrency);
    if (asset !== 'OUNCE_USD') {
      const live = getLiveAssetPrice(appState, asset, nextCurrency);
      const decimals = getAssetDecimals(asset, nextCurrency);
      const suggested =
        condition === 'above' ? live * 1.01 : live * 0.99;
      setTargetPriceInput(suggested.toFixed(decimals));
    }
  };

  const applyQuickOffset = (pctOffset: number) => {
    const decimals = getAssetDecimals(asset, effectiveCurrency);
    const nextVal = currentLivePrice * (1 + pctOffset / 100);
    setTargetPriceInput(nextVal.toFixed(decimals));
    setCondition(pctOffset >= 0 ? 'above' : 'below');
  };

  const handleRequestPush = async () => {
    const status = await requestPushPermission();
    setPushStatus(status);
    if (status === 'granted') {
      onUpdateState({ enablePushNotifications: true });
      sendBrowserPushNotification(
        'Adnex Price Alerts Enabled',
        'You will now receive instant push notifications when gold price milestones are reached.',
        'adnex-push-enabled'
      );
      showFeedback('success', 'Browser Push Notifications enabled successfully.');
    } else if (status === 'denied') {
      showFeedback(
        'error',
        'Push notifications are blocked by your browser. Please allow notifications in site settings.'
      );
    } else if (status === 'unsupported') {
      showFeedback(
        'error',
        'This browser does not support Web Push Notifications. Visual Signage Alerts will still work.'
      );
    }
  };

  const handleTestPush = async () => {
    let status = getPushPermissionStatus();
    if (status === 'default') {
      status = await requestPushPermission();
      setPushStatus(status);
    }
    if (status !== 'granted') {
      showFeedback(
        'error',
        status === 'denied'
          ? 'Browser notifications are blocked in site permissions.'
          : 'Please allow browser notifications first to test push delivery.'
      );
      return;
    }

    const formatted = formatAlertPrice(
      currentLivePrice,
      asset,
      effectiveCurrency
    );
    const sent = sendBrowserPushNotification(
      `Gold Milestone Test: ${getAssetDisplayName(asset)}`,
      `Current live rate is ${formatted}. Push alert delivery is active!`,
      `adnex-test-${Date.now()}`
    );
    if (playSound) {
      playAlertChime(condition);
    }
    if (sent) {
      showFeedback('success', 'Test push notification dispatched to your device.');
    } else {
      showFeedback('error', 'Could not dispatch push notification in this environment.');
    }
  };

  const handleTestVisual = () => {
    const target = parseFloat(targetPriceInput) || currentLivePrice;
    if (playSound) {
      playAlertChime(condition);
    }
    if (onTestVisualAlert) {
      onTestVisualAlert({
        type: condition === 'above' ? 'milestone_above' : 'milestone_below',
        percentChange:
          currentLivePrice > 0
            ? Math.abs(((target - currentLivePrice) / currentLivePrice) * 100)
            : 0,
        oldPrice: currentLivePrice,
        newPrice: target,
        timestamp: Date.now(),
        milestoneLabel:
          label.trim() ||
          `${asset} ${condition === 'above' ? 'Target High' : 'Target Low'} Milestone`,
        assetLabel: getAssetDisplayName(asset),
        targetPrice: target,
        currencyCode: asset === 'OUNCE_USD' ? 'USD/oz' : effectiveCurrency,
      });
    } else {
      showFeedback('info', 'Visual alert test triggered.');
    }
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    const numericTarget = parseFloat(targetPriceInput);
    if (isNaN(numericTarget) || numericTarget <= 0) {
      showFeedback('error', 'Please enter a valid positive target price.');
      return;
    }

    if ((notifyMode === 'push' || notifyMode === 'both') && pushStatus === 'default') {
      requestPushPermission().then((res) => setPushStatus(res));
    }

    const autoLabel = `${asset === 'OUNCE_USD' ? 'Spot Ounce' : asset} ${
      condition === 'above' ? '≥' : '≤'
    } ${formatAlertPrice(numericTarget, asset, effectiveCurrency)}`;

    const newRule: PriceAlertRule = {
      id: `alert-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: label.trim() || autoLabel,
      asset,
      condition,
      targetPrice: numericTarget,
      currency: effectiveCurrency,
      notifyMode,
      playSound,
      repeatMode,
      cooldownMinutes: repeatMode === 'cooldown' ? cooldownMinutes : undefined,
      enabled: true,
      triggeredCount: 0,
      createdAt: Date.now(),
    };

    const existing = appState.priceAlerts || [];
    onUpdateState({
      priceAlerts: [newRule, ...existing],
      enablePushNotifications:
        notifyMode === 'push' || notifyMode === 'both'
          ? true
          : appState.enablePushNotifications,
    });

    setLabel('');
    showFeedback(
      'success',
      `Milestone "${newRule.label}" added. Remember to click Apply & Save Settings.`
    );
  };

  const toggleRuleEnabled = (id: string) => {
    const updated = (appState.priceAlerts || []).map((r) =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    );
    onUpdateState({ priceAlerts: updated });
  };

  const deleteRule = (id: string) => {
    const updated = (appState.priceAlerts || []).filter((r) => r.id !== id);
    onUpdateState({ priceAlerts: updated });
  };

  const clearLogs = () => {
    onUpdateState({ priceAlertLogs: [] });
    showFeedback('info', 'Alert trigger history cleared.');
  };

  const rules = appState.priceAlerts || [];
  const logs = appState.priceAlertLogs || [];
  const activeCount = rules.filter((r) => r.enabled).length;

  return (
    <div className="space-y-6">
      {/* PUSH & VISUAL ALERT STATUS BAR */}
      <div className="border border-gold-500/30 bg-gradient-to-br from-[#16130b] to-[#101010] p-5 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400 shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-extrabold text-gold-300 uppercase tracking-widest">
                Price Milestone Alerts & Push Notifications
              </h3>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Set multi-karat & spot ounce milestones with instant browser push, TV signage visual overlays, and audio chimes.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <span
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border ${
                pushStatus === 'granted'
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                  : pushStatus === 'denied'
                  ? 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                  : 'bg-amber-950/60 border-amber-500/40 text-amber-300'
              }`}
            >
              Push:{' '}
              {pushStatus === 'granted'
                ? 'ACTIVE'
                : pushStatus === 'denied'
                ? 'BLOCKED'
                : pushStatus === 'unsupported'
                ? 'UNSUPPORTED'
                : 'PERMISSION NEEDED'}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-gold-500/15 border border-gold-500/30 text-gold-300">
              {activeCount} Active
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {pushStatus !== 'granted' && pushStatus !== 'unsupported' && (
            <button
              type="button"
              onClick={handleRequestPush}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider cursor-pointer flex items-center space-x-1.5 shadow-md transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Enable Browser Push</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleTestPush}
            className="bg-[#1b1b1b] hover:bg-[#252525] border border-gold-500/40 text-gold-300 font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider cursor-pointer flex items-center space-x-1.5 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Test Push Alert</span>
          </button>

          <button
            type="button"
            onClick={handleTestVisual}
            className="bg-[#1b1b1b] hover:bg-[#252525] border border-amber-500/40 text-amber-300 font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider cursor-pointer flex items-center space-x-1.5 transition-all"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>Test Visual Overlay</span>
          </button>
        </div>

        {feedbackMsg && (
          <div
            className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center space-x-2 ${
              feedbackMsg.type === 'success'
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : feedbackMsg.type === 'error'
                ? 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                : 'bg-amber-950/60 border-amber-500/40 text-amber-200'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{feedbackMsg.text}</span>
          </div>
        )}
      </div>

      {/* LIVE MARKET REFERENCE STRIP */}
      <div className="border border-white/10 bg-[#121212] p-4 rounded-2xl space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            Live Market Reference (Click to Target)
          </span>
          <span className="text-[10px] font-mono text-gold-400">
            Currency: {effectiveCurrency}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {ASSET_OPTIONS.map((opt) => {
            const cur = opt.value === 'OUNCE_USD' ? 'USD' : currency;
            const liveVal = getLiveAssetPrice(appState, opt.value, cur);
            const isSelected = asset === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleAssetSelect(opt.value)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gold-500/15 border-gold-400 text-white shadow-md'
                    : 'bg-[#181818] border-white/10 text-gray-300 hover:border-gold-500/40'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase text-gold-400">
                  {opt.short}
                </div>
                <div className="text-sm font-mono font-black text-white mt-0.5">
                  {liveVal.toFixed(getAssetDecimals(opt.value, cur))}
                </div>
                <div className="text-[9px] font-mono text-gray-400">
                  {opt.value === 'OUNCE_USD' ? 'USD/oz' : `${cur}/g`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CREATE NEW MILESTONE FORM */}
      <form
        onSubmit={handleAddRule}
        className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Create Custom Price Milestone</span>
          </h3>
          <span className="text-[10px] font-mono text-gray-400">
            Live {asset === 'OUNCE_USD' ? 'XAU/oz' : asset}:{' '}
            <strong className="text-gold-300">
              {formatAlertPrice(currentLivePrice, asset, effectiveCurrency)}
            </strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Alert Name */}
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Milestone Label (Optional)
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder={`e.g. ${asset} Breakout Target / تنبيه سعر الذهب`}
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:border-gold-500 focus:outline-none"
            />
          </div>

          {/* Currency Selector */}
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Alert Currency
            </label>
            <select
              value={effectiveCurrency}
              disabled={asset === 'OUNCE_USD'}
              onChange={(e) =>
                handleCurrencyChange(e.target.value as 'OMR' | 'USD' | 'EUR')
              }
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white focus:border-gold-500 focus:outline-none disabled:opacity-50 cursor-pointer"
            >
              <option value="OMR">OMR (Omani Rial)</option>
              <option value="USD">USD (US Dollar)</option>
              <option value="EUR">EUR (Euro)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Asset */}
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Gold Purity / Spot Asset
            </label>
            <select
              value={asset}
              onChange={(e) =>
                handleAssetSelect(e.target.value as PriceAlertAsset)
              }
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white focus:border-gold-500 focus:outline-none cursor-pointer"
            >
              {ASSET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Condition */}
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Trigger Condition
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCondition('above')}
                className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer transition-all ${
                  condition === 'above'
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                    : 'bg-[#181818] border-white/10 text-gray-400 hover:border-white/30'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>≥ Above</span>
              </button>
              <button
                type="button"
                onClick={() => setCondition('below')}
                className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer transition-all ${
                  condition === 'below'
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-[#181818] border-white/10 text-gray-400 hover:border-white/30'
                }`}
              >
                <TrendingDown className="w-3.5 h-3.5" />
                <span>≤ Below</span>
              </button>
            </div>
          </div>

          {/* Target Price */}
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Target Milestone Price ({asset === 'OUNCE_USD' ? 'USD/oz' : `${effectiveCurrency}/g`})
            </label>
            <input
              type="number"
              step={getAssetDecimals(asset, effectiveCurrency) === 3 ? '0.001' : '0.01'}
              value={targetPriceInput}
              onChange={(e) => setTargetPriceInput(e.target.value)}
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm font-mono font-bold text-gold-300 focus:border-gold-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Quick Offset Helpers */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-black/40 border border-white/5 px-3.5 py-2 rounded-xl">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Quick Target Presets:
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {[-2, -1, -0.5, 0.5, 1, 2].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => applyQuickOffset(pct)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border cursor-pointer transition-all ${
                  pct > 0
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/50'
                    : 'bg-rose-950/40 border-rose-500/30 text-rose-300 hover:bg-rose-900/50'
                }`}
              >
                {pct > 0 ? `+${pct}%` : `${pct}%`}
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Channel, Repeat Mode & Sound */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Notification Channel
            </label>
            <select
              value={notifyMode}
              onChange={(e) =>
                setNotifyMode(e.target.value as PriceAlertNotifyMode)
              }
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white focus:border-gold-500 focus:outline-none cursor-pointer"
            >
              <option value="both">Visual Signage + Browser Push</option>
              <option value="visual">Visual Signage Overlay Only</option>
              <option value="push">Browser Push Notification Only</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">
              Trigger Frequency
            </label>
            <div className="flex space-x-2">
              <select
                value={repeatMode}
                onChange={(e) =>
                  setRepeatMode(e.target.value as 'once' | 'cooldown')
                }
                className="flex-1 bg-[#181818] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white focus:border-gold-500 focus:outline-none cursor-pointer"
              >
                <option value="once">Once (Auto-Pause)</option>
                <option value="cooldown">Repeat w/ Cooldown</option>
              </select>

              {repeatMode === 'cooldown' && (
                <select
                  value={cooldownMinutes}
                  onChange={(e) =>
                    setCooldownMinutes(parseInt(e.target.value, 10) || 5)
                  }
                  className="w-24 bg-[#181818] border border-white/15 rounded-xl px-2 py-2 text-xs font-mono font-bold text-gold-300 focus:border-gold-500 focus:outline-none cursor-pointer"
                >
                  <option value={1}>1m</option>
                  <option value={5}>5m</option>
                  <option value={15}>15m</option>
                  <option value={60}>60m</option>
                </select>
              )}
            </div>
          </div>

          <div className="flex items-end space-x-2">
            <button
              type="button"
              onClick={() => setPlaySound(!playSound)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center space-x-1.5 cursor-pointer transition-all ${
                playSound
                  ? 'bg-gold-500/20 border-gold-500/50 text-gold-300'
                  : 'bg-[#181818] border-white/10 text-gray-400'
              }`}
              title="Toggle alert chime sound"
            >
              {playSound ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              <span>{playSound ? 'Chime On' : 'Muted'}</span>
            </button>

            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-black font-extrabold py-2 px-4 rounded-xl text-xs uppercase tracking-wider shadow-lg cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Milestone</span>
            </button>
          </div>
        </div>
      </form>

      {/* ACTIVE & PAUSED MILESTONES LIST */}
      <div className="border border-gold-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-xs font-extrabold text-gold-400 uppercase tracking-widest flex items-center space-x-2">
            <Bell className="w-4 h-4" />
            <span>Configured Price Milestones ({rules.length})</span>
          </h3>
          {rules.length > 0 && (
            <span className="text-[10px] font-mono text-gray-400">
              Evaluated on every live sync & manual rate update
            </span>
          )}
        </div>

        {rules.length === 0 ? (
          <div className="text-center py-8 bg-black/30 rounded-xl border border-dashed border-white/10 space-y-2">
            <BellOff className="w-7 h-7 text-gray-500 mx-auto" />
            <p className="text-xs font-bold text-gray-300">
              No Custom Price Milestones Configured
            </p>
            <p className="text-[11px] text-gray-500 max-w-md mx-auto">
              Create your first milestone above to get instant push notifications and visual alerts whenever 24K, 22K, 21K, 18K, or Spot Ounce reaches your target.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {rules.map((rule) => {
              const effCurr =
                rule.asset === 'OUNCE_USD' ? 'USD' : rule.currency || 'OMR';
              const live = getLiveAssetPrice(appState, rule.asset, effCurr);
              const diff = rule.targetPrice - live;
              const decimals = getAssetDecimals(rule.asset, effCurr);
              const isCurrentlyMet =
                rule.condition === 'above'
                  ? live >= rule.targetPrice
                  : live <= rule.targetPrice;

              return (
                <div
                  key={rule.id}
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                    rule.enabled
                      ? 'bg-[#181818] border-gold-500/30'
                      : 'bg-[#111111] border-white/5 opacity-70'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-black uppercase ${
                          rule.condition === 'above'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {rule.asset === 'OUNCE_USD' ? 'XAU/oz' : rule.asset}{' '}
                        {rule.condition === 'above' ? '≥' : '≤'}{' '}
                        {rule.targetPrice.toFixed(decimals)} {effCurr}
                      </span>

                      <span className="text-xs font-bold text-white">
                        {rule.label}
                      </span>

                      {isCurrentlyMet && (
                        <span className="px-2 py-0.5 rounded bg-gold-500/20 border border-gold-500/40 text-gold-300 text-[9px] font-bold uppercase">
                          Target Reached
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[10px] text-gray-400 font-mono">
                      <span>
                        Live: {live.toFixed(decimals)} {effCurr} (
                        {diff >= 0 ? `+${diff.toFixed(decimals)}` : diff.toFixed(decimals)})
                      </span>
                      <span>•</span>
                      <span className="uppercase">
                        {rule.notifyMode === 'both'
                          ? 'Visual + Push'
                          : rule.notifyMode === 'push'
                          ? 'Push Only'
                          : 'Visual Only'}
                      </span>
                      <span>•</span>
                      <span>
                        {rule.repeatMode === 'once'
                          ? 'Once'
                          : `Every ${rule.cooldownMinutes || 5}m`}
                      </span>
                      {rule.playSound && (
                        <>
                          <span>•</span>
                          <span className="text-gold-400 flex items-center space-x-0.5">
                            <Volume2 className="w-3 h-3" />
                            <span>Sound</span>
                          </span>
                        </>
                      )}
                      {rule.lastTriggeredAt && (
                        <>
                          <span>•</span>
                          <span className="text-amber-300">
                            Triggered {rule.triggeredCount || 1}x (Last:{' '}
                            {new Date(rule.lastTriggeredAt).toLocaleTimeString()})
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleRuleEnabled(rule.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wider border cursor-pointer flex items-center space-x-1 transition-all ${
                        rule.enabled
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                          : 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25'
                      }`}
                    >
                      {rule.enabled ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Armed</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3 h-3" />
                          <span>{rule.lastTriggeredAt ? 'Re-arm' : 'Paused'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteRule(rule.id)}
                      className="p-1.5 rounded-lg bg-rose-950/50 hover:bg-rose-600 border border-rose-500/30 text-rose-300 hover:text-white cursor-pointer transition-all"
                      title="Delete Milestone"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 24K RANGE THRESHOLD GUARD (EXPOSED IN DIRECT SETTINGS) */}
      <div className="border border-amber-500/20 bg-[#121212] p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-xs font-extrabold text-amber-400 uppercase tracking-widest flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4" />
            <span>24K Signage Range Guard (Continuous Warning Banner)</span>
          </h3>
          <label className="inline-flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(appState.enableThresholdAlert)}
              onChange={(e) =>
                onUpdateState({ enableThresholdAlert: e.target.checked })
              }
              className="w-4 h-4 accent-gold-500 rounded cursor-pointer"
            />
            <span className="text-xs font-bold text-gray-200 uppercase">
              {appState.enableThresholdAlert ? 'Enabled' : 'Disabled'}
            </span>
          </label>
        </div>

        <p className="text-[11px] text-gray-400">
          Displays a persistent flashing warning banner across the TV signage screen whenever 24K Gold (OMR/g) falls below Min or exceeds Max.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">
              24K Min Limit (OMR/Gram)
            </label>
            <input
              type="number"
              step="0.001"
              value={appState.thresholdMin24k || ''}
              disabled={!appState.enableThresholdAlert}
              onChange={(e) =>
                onUpdateState({
                  thresholdMin24k: parseFloat(e.target.value) || 0,
                })
              }
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm font-mono font-bold text-white focus:border-gold-500 focus:outline-none disabled:opacity-40"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">
              24K Max Limit (OMR/Gram)
            </label>
            <input
              type="number"
              step="0.001"
              value={appState.thresholdMax24k || ''}
              disabled={!appState.enableThresholdAlert}
              onChange={(e) =>
                onUpdateState({
                  thresholdMax24k: parseFloat(e.target.value) || 0,
                })
              }
              className="w-full bg-[#181818] border border-white/15 rounded-xl px-3.5 py-2 text-sm font-mono font-bold text-white focus:border-gold-500 focus:outline-none disabled:opacity-40"
            />
          </div>
        </div>
      </div>

      {/* RECENT TRIGGER HISTORY LOG */}
      {logs.length > 0 && (
        <div className="border border-white/10 bg-[#121212] p-5 rounded-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <h3 className="text-xs font-extrabold text-gray-300 uppercase tracking-widest flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gold-400" />
              <span>Recent Milestone Triggers ({logs.length})</span>
            </h3>
            <button
              type="button"
              onClick={clearLogs}
              className="text-[10px] font-bold text-rose-400 hover:text-rose-300 uppercase tracking-wider cursor-pointer"
            >
              Clear History
            </button>
          </div>
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {logs.slice(0, 15).map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between text-[11px] bg-black/40 border border-white/5 rounded-lg px-3 py-2"
              >
                <div className="flex items-center space-x-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      entry.condition === 'above'
                        ? 'bg-emerald-400'
                        : 'bg-rose-400'
                    }`}
                  />
                  <span className="font-bold text-white">{entry.label}</span>
                  <span className="text-gray-400 font-mono">
                    Hit {formatAlertPrice(entry.actualPrice, entry.asset, entry.currency)}
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">
                  {new Date(entry.timestamp).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
