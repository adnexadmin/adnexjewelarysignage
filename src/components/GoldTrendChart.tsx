import React from 'react';
import { formatArabicNumber } from '../data/defaultState';

interface GoldTrendChartProps {
  chartPoints: number[];
  ouncePrice: number;
  usdOmrFactor: number;
  arabicFormat: 'eastern' | 'western';
  selectedCurrency?: 'OMR' | 'USD' | 'EUR';
  omrToUsdRate?: number;
  omrToEurRate?: number;
}

export const GoldTrendChart: React.FC<GoldTrendChartProps> = ({
  chartPoints,
  ouncePrice,
  usdOmrFactor,
  arabicFormat,
  selectedCurrency = 'OMR',
  omrToUsdRate = 2.5974,
  omrToEurRate = 2.4215,
}) => {
  // Compute currency multiplier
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

  // Let's compute min and max for rendering heights
  const rawPoints = chartPoints.length > 0 ? chartPoints : [28.1, 28.2, 28.15, 28.4, 28.35, 28.45, 28.55];
  const points = rawPoints.map(p => p * factor);
  
  const minVal = Math.min(...points);
  const maxVal = Math.max(...points);
  const range = maxVal - minVal || 1;
  
  // Extend boundaries by 15% for layout spacing
  const minBound = minVal - range * 0.15;
  const maxBound = maxVal + range * 0.15;
  const boundRange = maxBound - minBound;

  const width = 500;
  const height = 110;

  // Generate SVG coordinates
  const coords = points.map((p, index) => {
    const x = (index * (width / 6));
    const y = height - ((p - minBound) / boundRange) * (height - 20) - 10;
    return { x, y, val: p };
  });

  // SVG Line path
  const linePath = coords.reduce((acc, c, idx) => {
    return acc + (idx === 0 ? `M ${c.x} ${c.y}` : ` L ${c.x} ${c.y}`);
  }, "");

  // SVG Fill Area path
  const areaPath = linePath ? `${linePath} L ${coords[coords.length - 1].x} ${height} L ${coords[0].x} ${height} Z` : "";

  // Last point is today's point
  const lastCoord = coords[coords.length - 1] || { x: width, y: height / 2, val: points[6] };

  // Generate date labels (last 7 days backwards from today)
  const daysOfWeekEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const daysOfWeekAr = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  
  const labels = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayNameEn = daysOfWeekEn[d.getDay()];
    const dayNameAr = daysOfWeekAr[d.getDay()];
    const dateNum = d.getDate();
    return {
      en: `${dayNameEn} ${dateNum}`,
      ar: `${formatArabicNumber(dateNum, arabicFormat)} ${dayNameAr}`
    };
  });

  // Calculate approximate USD value mapping for the dual display (USD per Ounce)
  // OMR 24K Gram base = (Ounce USD / 31.1034768) * OMR_Factor
  // So Ounce USD = (OMR_Gram_Price / OMR_Factor) * 31.1034768
  const toUsdOunce = (valInSelectedCurrency: number) => {
    const omrVal = valInSelectedCurrency / factor;
    return (omrVal / usdOmrFactor) * 31.1034768;
  };

  return (
    <div className="flex-1 flex flex-col justify-between h-[155px]">
      <div className="flex justify-between items-center border-b border-white/5 pb-1 mb-1.5">
        <div className="flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse"></span>
          <span className="text-[8.5px] uppercase tracking-wider text-gray-400 font-bold">
            7-Day Gold Trend / اتجاه سوق الذهب ({selectedCurrency})
          </span>
        </div>
        <span className="font-cairo text-[7.5px] text-gold-400 font-bold" dir="rtl">
          مخطط اتجاه الذهب الأسبوعي عيار ٢٤ ({selectedCurrency === 'USD' ? 'دولار' : selectedCurrency === 'EUR' ? 'يورو' : 'ر.ع.'})
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="flex-1 relative w-full h-[110px] bg-black/30 rounded-lg border border-white/5 p-1 overflow-hidden">
        {/* Dual Axis Reference Labels */}
        <div className="absolute top-1 left-2 text-[6.5px] text-gold-400 font-mono flex flex-col leading-none">
          <span className="font-bold">MAX: {maxVal.toFixed(decimals)} {currencyLabel}</span>
          <span className="text-gray-500">(${toUsdOunce(maxVal).toFixed(1)}/oz)</span>
        </div>
        <div className="absolute bottom-6 left-2 text-[6.5px] text-gold-400 font-mono flex flex-col leading-none">
          <span className="font-bold">MIN: {minVal.toFixed(decimals)} {currencyLabel}</span>
          <span className="text-gray-500">(${toUsdOunce(minVal).toFixed(1)}/oz)</span>
        </div>

        <svg className="w-full h-[85px]" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <defs>
            {/* Golden Gradient for Area Fill */}
            <linearGradient id="chartGoldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.0" />
            </linearGradient>
            
            {/* Glow Filter for line */}
            <filter id="glowFilter" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#d4af37" floodOpacity="0.7" />
            </filter>
          </defs>

          {/* Horizontal Grid lines */}
          <line x1="0" y1={height * 0.25} x2={width} y2={height * 0.25} stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
          <line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
          <line x1="0" y1={height * 0.75} x2={width} y2={height * 0.75} stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />

          {/* Vertical Grid lines */}
          {coords.map((c, i) => (
            <line key={`v-${i}`} x1={c.x} y1="0" x2={c.x} y2={height} stroke="rgba(255,255,255,0.03)" />
          ))}

          {/* Gradient Area Fill */}
          {areaPath && (
            <path d={areaPath} fill="url(#chartGoldGradient)" />
          )}

          {/* Gold Trend Stroke Line */}
          {linePath && (
            <path d={linePath} fill="none" stroke="#d4af37" strokeWidth="2.5" filter="url(#glowFilter)" />
          )}

          {/* Data Nodes */}
          {coords.map((c, i) => (
            <g key={`point-${i}`} className="group">
              <circle
                cx={c.x}
                cy={c.y}
                r={i === 6 ? 5 : 3}
                fill={i === 6 ? "#ffffff" : "#d4af37"}
                stroke="#050505"
                strokeWidth={i === 6 ? 2.5 : 1.5}
                className={i === 6 ? "animate-pulse" : ""}
              />
              {/* Tooltip on hover */}
              <text
                x={c.x}
                y={c.y - 8}
                textAnchor="middle"
                className="opacity-0 group-hover:opacity-100 fill-white text-[7.5px] font-mono font-bold transition-opacity duration-200"
              >
                {c.val.toFixed(decimals)}
              </text>
            </g>
          ))}
        </svg>

        {/* Localized X-Axis Labels */}
        <div className="absolute bottom-0 inset-x-0 h-5 flex justify-between px-2 items-center bg-black/40 border-t border-white/5">
          {labels.map((lbl, idx) => (
            <div key={`lbl-${idx}`} className="flex flex-col items-center justify-center text-[6px] scale-95 leading-none">
              <span className="text-gray-300 font-mono font-bold uppercase">{lbl.en}</span>
              <span className="text-gold-400 font-cairo text-[5px] mt-0.5">{lbl.ar}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
