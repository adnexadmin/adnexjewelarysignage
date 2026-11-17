import {
  AppState,
  PriceAlertAsset,
  PriceAlertLogEntry,
  PriceAlertRule,
} from '../types';

export type PushPermissionStatus = 'granted' | 'denied' | 'default' | 'unsupported';

export function getCurrencyFactor(
  state: AppState,
  currency: 'OMR' | 'USD' | 'EUR'
): number {
  if (currency === 'USD') return state.omrToUsdRate || 2.5974;
  if (currency === 'EUR') return state.omrToEurRate || 2.4215;
  return 1;
}

export function getLiveAssetPrice(
  state: AppState,
  asset: PriceAlertAsset,
  currency: 'OMR' | 'USD' | 'EUR'
): number {
  if (asset === 'OUNCE_USD') {
    return state.ouncePrice || 0;
  }

  let baseOmr = state.base24;
  if (asset === '22K') baseOmr = state.base22;
  else if (asset === '21K') baseOmr = state.base21;
  else if (asset === '18K') baseOmr = state.base18;

  const factor = getCurrencyFactor(state, currency);
  const decimals = currency === 'OMR' ? 3 : 2;
  return parseFloat((baseOmr * factor).toFixed(decimals));
}

export function getAssetDecimals(
  asset: PriceAlertAsset,
  currency: 'OMR' | 'USD' | 'EUR'
): number {
  if (asset === 'OUNCE_USD') return 2;
  return currency === 'OMR' ? 3 : 2;
}

export function formatAlertPrice(
  value: number,
  asset: PriceAlertAsset,
  currency: 'OMR' | 'USD' | 'EUR'
): string {
  const decimals = getAssetDecimals(asset, currency);
  const unit = asset === 'OUNCE_USD' ? 'USD/oz' : `${currency}/g`;
  return `${value.toFixed(decimals)} ${unit}`;
}

export function getAssetDisplayName(asset: PriceAlertAsset): string {
  switch (asset) {
    case '24K':
      return '24K Pure Gold';
    case '22K':
      return '22K Jewellery Gold';
    case '21K':
      return '21K Heritage Gold';
    case '18K':
      return '18K Designer Gold';
    case 'OUNCE_USD':
      return 'Global Spot Gold (XAU/oz)';
  }
}

export function getPushPermissionStatus(): PushPermissionStatus {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission as PushPermissionStatus;
}

export async function requestPushPermission(): Promise<PushPermissionStatus> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    const result = await Notification.requestPermission();
    return result as PushPermissionStatus;
  } catch (err) {
    console.warn('Notification permission request failed:', err);
    return getPushPermissionStatus();
  }
}

export function sendBrowserPushNotification(
  title: string,
  body: string,
  tag?: string
): boolean {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }
  try {
    const notification = new Notification(title, {
      body,
      icon: '/app_logo.jpg',
      badge: '/app_logo.jpg',
      tag: tag || `adnex-price-alert-${Date.now()}`,
      requireInteraction: false,
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };
    return true;
  } catch (err) {
    console.warn('Failed to send browser push notification:', err);
    return false;
  }
}

export function playAlertChime(direction: 'above' | 'below'): void {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes =
      direction === 'above' ? [587.33, 880, 1174.66] : [880, 659.25, 493.88];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.12 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.38);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1500);
  } catch (err) {
    console.warn('Audio chime skipped:', err);
  }
}

export interface EvaluatedAlertHit {
  rule: PriceAlertRule;
  livePrice: number;
}

export function evaluatePriceAlerts(
  state: AppState,
  now: number = Date.now()
): {
  triggered: EvaluatedAlertHit[];
  updatedAlerts: PriceAlertRule[];
  newLogs: PriceAlertLogEntry[];
} {
  const rules = state.priceAlerts || [];
  if (rules.length === 0) {
    return { triggered: [], updatedAlerts: rules, newLogs: [] };
  }

  const triggered: EvaluatedAlertHit[] = [];
  const newLogs: PriceAlertLogEntry[] = [];

  const updatedAlerts = rules.map((rule) => {
    if (!rule.enabled) return rule;

    const effectiveCurrency =
      rule.asset === 'OUNCE_USD' ? 'USD' : rule.currency || 'OMR';
    const livePrice = getLiveAssetPrice(state, rule.asset, effectiveCurrency);
    if (!livePrice || livePrice <= 0) return rule;

    const isConditionMet =
      rule.condition === 'above'
        ? livePrice >= rule.targetPrice
        : livePrice <= rule.targetPrice;

    if (!isConditionMet) return rule;

    // Respect cooldown if repeatMode === 'cooldown'
    if (rule.repeatMode === 'cooldown' && rule.lastTriggeredAt) {
      const cooldownMs = (rule.cooldownMinutes ?? 5) * 60 * 1000;
      if (now - rule.lastTriggeredAt < cooldownMs) {
        return rule;
      }
    }

    // Rule triggered!
    triggered.push({ rule, livePrice });

    newLogs.push({
      id: `log-${now}-${Math.random().toString(36).slice(2, 7)}`,
      ruleId: rule.id,
      label: rule.label,
      asset: rule.asset,
      condition: rule.condition,
      targetPrice: rule.targetPrice,
      actualPrice: livePrice,
      currency: effectiveCurrency,
      notifyMode: rule.notifyMode,
      timestamp: now,
    });

    return {
      ...rule,
      enabled: rule.repeatMode === 'once' ? false : true,
      lastTriggeredAt: now,
      lastTriggeredPrice: livePrice,
      triggeredCount: (rule.triggeredCount || 0) + 1,
    };
  });

  return { triggered, updatedAlerts, newLogs };
}
