import React, { useMemo, useState } from 'react';
import { formatArabicNumber } from '../data/defaultState';

type Timeframe = '1H' | '1D' | '7D' | '30D';

interface GoldTrendChartProps {
  chartPoints: number[];
  ouncePrice: number;
  usdOmrFactor: number;
  arabicFormat: 'eastern' | 'western';
  selectedCurrency?: 'OMR' | 'USD' | 'EUR';
  omrToUsdRate?: number;
  omrToEurRate?: number;
  isLightTheme?: boolean;
}

const TIMEFRAMES: Timeframe[] = ['1H', '1D', '7D', '30D'];

const TIMEFRAME_META: Record<
  Timeframe,
  { titleEn: string; titleAr: string }
> = {
  '1H': { titleEn: '1H Spot Trend', titleAr: 'اتجاه الساعة' },
  '1D': { titleEn: '24H Spot Trend', titleAr: 'اتجاه اليوم' },
  '7D': { titleEn: '7D Spot Trend', titleAr: 'الاتجاه الأسبوعي' },
  '30D': { titleEn: '30D Spot Trend', titleAr: 'الاتجاه الشهري' },
};

export const GoldTrendChart: React.FC<GoldTrendChartProps> = ({
  chartPoints,
  ouncePrice,
  usdOmrFactor,
  arabicFormat,
  selectedCurrency = 'OMR',
  omrToUsdRate = 2.5974,
  omrToEurRate = 2.4215,
  isLightTheme = false,
}) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('7D');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  let factor = 1;
  let currencyLabel = 'OMR';
  let decimals = 3;

  if (selectedCurrency === 'USD') {
    factor = omrToUsdRate;
    currencyLabel = 'USD';
    decimals = 2;
  } else if (selectedCurrency === 'EUR') {
    factor = omrToEurRate;
    currencyLabel = 'EUR';
    decimals = 2;
  }

  const raw7dPoints =
    chartPoints.length > 0
      ? chartPoints
      : [28.1, 28.25, 28.15, 28.4, 28.35, 28.45, 28.55];
  const liveOmr =
    raw7dPoints[raw7dPoints.length - 1] ||
    (ouncePrice / 31.1034768) * usdOmrFactor;

  const rawPoints = useMemo(() => {
    if (timeframe === '7D') return raw7dPoints;
    if (timeframe === '1H') {
      const offsets = [-0.0014, -0.0009, -0.0016, -0.0005, 0.0004, -0.0003, 0];
      return offsets.map((pct) => parseFloat((liveOmr * (1 + pct)).toFixed(3)));
    }
    if (timeframe === '1D') {
      const offsets = [-0.0052, -0.0038, -0.0064, -0.0029, 0.0018, -0.0012, 0];
      return offsets.map((pct) => parseFloat((liveOmr * (1 + pct)).toFixed(3)));
    }
    const sevenDayStart = raw7dPoints[0] ?? liveOmr * 0.985;
    const offsets = [-0.026, -0.019, -0.023, -0.014, -0.009];
    const olderFive = offsets.map((pct) =>
      parseFloat((liveOmr * (1 + pct)).toFixed(3))
    );
    return [...olderFive, sevenDayStart, liveOmr];
  }, [timeframe, raw7dPoints, liveOmr]);

  const points = rawPoints.map((p) => p * factor);
  const minVal = Math.min(...points);
  const maxVal = Math.max(...points);
  const range = maxVal - minVal || 0.01;
  const minBound = minVal - range * 0.2;
  const maxBound = maxVal + range * 0.2;
  const boundRange = maxBound - minBound;

  const width = 500;
  const height = 96;
  const padX = 14;
  const plotWidth = width - padX * 2;

  const coords = points.map((p, index) => {
    const ratio = points.length > 1 ? index / (points.length - 1) : 0;
    const x = padX + ratio * plotWidth;
    const y = height - ((p - minBound) / boundRange) * (height - 22) - 10;
    return { x, y, val: p };
  });

  const linePath = useMemo(() => {
    if (coords.length === 0) return '';
    if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
    let d = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i];
      const p1 = coords[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  }, [coords]);

  const areaPath = linePath
    ? `${linePath} L ${coords[coords.length - 1].x} ${height} L ${coords[0].x} ${height} Z`
    : '';

  const firstVal = points[0] || 0;
  const lastVal = points[points.length - 1] || 0;
  const changePct = firstVal > 0 ? ((lastVal - firstVal) / firstVal) * 100 : 0;
  const isPositive = changePct >= 0;

  const labels = useMemo(() => {
    const now = new Date();
    const daysOfWeekEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    if (timeframe === '1H') {
      return Array.from({ length: 7 }).map((_, i) => {
        const minsAgo = (6 - i) * 10;
        return minsAgo === 0 ? { en: 'Now', ar: 'الآن' } : { en: `-${minsAgo}m`, ar: `-${formatArabicNumber(minsAgo, arabicFormat)}د` };
      });
    }
    if (timeframe === '1D') {
      return Array.from({ length: 7 }).map((_, i) => {
        const hrsAgo = (6 - i) * 4;
        if (hrsAgo === 0) return { en: 'Now', ar: 'الآن' };
        const d = new Date(now.getTime() - hrsAgo * 3600 * 1000);
        const hrStr = `${String(d.getHours()).padStart(2, '0')}:00`;
        return { en: hrStr, ar: formatArabicNumber(hrStr, arabicFormat) };
      });
    }
    if (timeframe === '30D') {
      return Array.from({ length: 7 }).map((_, i) => {
        const daysAgo = (6 - i) * 5;
        if (daysAgo === 0) return { en: 'Today', ar: 'اليوم' };
        const d = new Date(now);
        d.setDate(d.getDate() - daysAgo);
        return { en: `${monthsEn[d.getMonth()]} ${d.getDate()}`, ar: `${d.getDate()}/${d.getMonth() + 1}` };
      });
    }
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (6 - i));
      return { en: `${daysOfWeekEn[d.getDay()]} ${d.getDate()}`, ar: `${d.getDate()}` };
    });
  }, [timeframe, arabicFormat]);

  const meta = TIMEFRAME_META[timeframe];
  const activeReadoutIdx = hoveredIdx !== null ? hoveredIdx : coords.length - 1;
  const activePoint = coords[activeReadoutIdx];

  return (
    <div className="flex-1 flex flex-col justify-between h-full min-w-0">
      {/* Header Row with Timeframe Toggle (Zero Borders) */}
      <div className="flex flex-wrap justify-between items-center pb-1.5 mb-1.5 gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8AD88] animate-pulse shrink-0" />
          <span
            className={`text-[9.5px] uppercase tracking-wider font-bold truncate ${
              isLightTheme ? 'text-[#2B060C]' : 'text-[#F5F3EF]'
            }`}
          >
            {meta.titleEn} ({selectedCurrency})
          </span>
          <span
            className={`text-[8.5px] font-mono font-extrabold px-2 py-0.5 rounded-full tabular-nums shrink-0 ${
              isPositive
                ? isLightTheme
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-emerald-950/80 text-emerald-300'
                : isLightTheme
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-rose-950/80 text-rose-300'
            }`}
          >
            {isPositive ? '+' : ''}
            {changePct.toFixed(2)}%
          </span>
        </div>

        {/* Active Readout + Tactile 7D Timeframe Pills */}
        <div className="flex items-center gap-2 shrink-0">
          {activePoint && (
            <span
              className={`hidden sm:inline font-mono tabular-nums text-[9px] font-bold px-2 py-0.5 rounded-full ${
                isLightTheme ? 'bg-[#26050B]/10 text-[#26050B]' : 'bg-[#090606] text-[#DFC8A6] signage-7d-well'
              }`}
            >
              {activePoint.val.toFixed(decimals)} {currencyLabel}
            </span>
          )}
          <div
            role="group"
            aria-label="Chart timeframe"
            className={`flex items-center rounded-full p-0.5 gap-0.5 ${
              isLightTheme ? 'bg-[#E5DEC9] signage-7d-light-well' : 'bg-[#090606] signage-7d-well'
            }`}
          >
            {TIMEFRAMES.map((tf) => {
              const isActive = timeframe === tf;
              return (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-2 py-0.5 rounded-full text-[8.5px] font-mono font-extrabold transition-all cursor-pointer leading-none ${
                    isActive
                      ? isLightTheme
                        ? 'bg-[#26050B] text-[#DFC8A6]'
                        : 'pill-7d-recessed-active text-[#DFC8A6]'
                      : isLightTheme
                        ? 'text-[#2B060C]/70 hover:text-[#2B060C]'
                        : 'text-[#B5A99E] hover:text-[#F5F3EF]'
                  }`}
                >
                  {tf}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SVG Chart Area (Recessed 7D Well, Zero Borders) */}
      <div
        className={`flex-1 relative w-full rounded-xl p-2 overflow-hidden ${
          isLightTheme
            ? 'bg-[#ECE7DC] signage-7d-light-well'
            : 'bg-[#090606] signage-7d-well'
        }`}
      >
        <div className="flex justify-between items-center text-[8px] font-mono tabular-nums px-1 mb-0.5 pointer-events-none">
          <span className={isLightTheme ? 'text-[#2B060C]/80 font-bold' : 'text-[#DFC8A6]'}>
            H: {maxVal.toFixed(decimals)} {currencyLabel}
          </span>
          <span className={isLightTheme ? 'text-[#2B060C]/70 font-bold' : 'text-[#B5A99E]'}>
            L: {minVal.toFixed(decimals)} {currencyLabel}
          </span>
        </div>

        <svg
          className="w-full h-[64px]"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="chartGoldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isLightTheme ? '#4A0E17' : '#C8AD88'} stopOpacity="0.32" />
              <stop offset="100%" stopColor={isLightTheme ? '#4A0E17' : '#C8AD88'} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((pctY) => (
            <line
              key={pctY}
              x1="0"
              y1={height * pctY}
              x2={width}
              y2={height * pctY}
              stroke={isLightTheme ? 'rgba(74,14,23,0.08)' : 'rgba(255,235,205,0.06)'}
              strokeDasharray="3 3"
            />
          ))}

          {areaPath && <path d={areaPath} fill="url(#chartGoldGradient)" />}

          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke={isLightTheme ? '#4A0E17' : '#C8AD88'}
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}

          {coords.map((c, i) => {
            const isLast = i === coords.length - 1;
            const isHovered = hoveredIdx === i;
            return (
              <g key={`point-${i}`} onMouseEnter={() => setHoveredIdx(i)}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={12}
                  fill="transparent"
                  className="cursor-pointer"
                />
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isLast || isHovered ? 4.5 : 2.5}
                  fill={isLast ? '#10b981' : isLightTheme ? '#4A0E17' : '#DFC8A6'}
                  stroke={isLightTheme ? '#F5F2EB' : '#090606'}
                  strokeWidth={2}
                />
              </g>
            );
          })}
        </svg>

        {/* Bottom X-Axis Timestamps */}
        <div
          className={`flex justify-between px-1 pt-0.5 text-[7.5px] font-mono uppercase ${
            isLightTheme ? 'text-[#2B060C]/70' : 'text-[#B5A99E]'
          }`}
        >
          {labels.map((lbl, idx) => (
            <span key={idx}>{lbl.en}</span>
          ))}
        </div>
      </div>
    </div>
  );
};
