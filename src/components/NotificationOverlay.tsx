import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PriceNotification } from '../types';
import { TrendingUp, TrendingDown, Bell, ShieldAlert, Award } from 'lucide-react';
import { forceArabicEastern } from '../data/defaultState';

interface NotificationOverlayProps {
  notification: PriceNotification | null;
  onClose: () => void;
}

export const NotificationOverlay: React.FC<NotificationOverlayProps> = ({ notification, onClose }) => {
  const isPositive =
    notification?.type === 'spike' || notification?.type === 'milestone_above';
  const isMilestone =
    notification?.type === 'milestone_above' || notification?.type === 'milestone_below';

  const currCode = notification?.currencyCode || 'USD';
  const decimals = currCode === 'OMR' ? 3 : 2;

  return (
    <AnimatePresence>
      {notification && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 z-[60] select-none cursor-pointer"
          onClick={onClose}
        >
          {/* Inner Card */}
          <motion.div
            initial={{ scale: 0.85, y: 30, rotateX: 10 }}
            animate={{ 
              scale: [0.85, 1.02, 1.0], 
              y: 0, 
              rotateX: 0,
              transition: { duration: 0.6, ease: "easeOut" }
            }}
            exit={{ scale: 0.9, opacity: 0, transition: { duration: 0.3 } }}
            className={`w-full max-w-xl rounded-2xl border-2 p-8 flex flex-col justify-between text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] ${
              isPositive 
                ? "border-gold-500/80 bg-[#0c0a04] shadow-[0_0_40px_rgba(212,175,55,0.35)]" 
                : "border-rose-500/80 bg-[#0d0406] shadow-[0_0_40px_rgba(239,68,68,0.35)]"
            }`}
            onClick={(e) => e.stopPropagation()} // Prevent click propagation to overlay
          >
            {/* Corner Decorative Ticks */}
            <div className={`absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 ${isPositive ? 'border-gold-500/50' : 'border-rose-500/50'}`}></div>
            <div className={`absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 ${isPositive ? 'border-gold-500/50' : 'border-rose-500/50'}`}></div>
            <div className={`absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 ${isPositive ? 'border-gold-500/50' : 'border-rose-500/50'}`}></div>
            <div className={`absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 ${isPositive ? 'border-gold-500/50' : 'border-rose-500/50'}`}></div>

            {/* Glowing background circles */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[80px] pointer-events-none opacity-20 ${
              isPositive ? 'bg-gold-500' : 'bg-rose-500'
            }`}></div>

            {/* Heading Section */}
            <div className="space-y-2 z-10">
              <div className="flex items-center justify-center space-x-3">
                <span className={`h-[1px] w-12 ${isPositive ? 'bg-gold-500/30' : 'bg-rose-500/30'}`}></span>
                <span className={`text-[10px] tracking-[0.3em] font-extrabold uppercase ${isPositive ? 'text-gold-400' : 'text-rose-400'}`}>
                  {isMilestone
                    ? 'Custom Price Milestone Reached / تحقق هدف السعر المخصص'
                    : 'Market Event Notification / إشعار طارئ من السوق'}
                </span>
                <span className={`h-[1px] w-12 ${isPositive ? 'bg-gold-500/30' : 'bg-rose-500/30'}`}></span>
              </div>
              
              <div className="flex justify-center py-2">
                <div className={`w-14 h-14 rounded-full border flex items-center justify-center relative ${
                  isPositive 
                    ? "border-gold-500 bg-gold-950/40 text-gold-400 shadow-[0_0_15px_rgba(212,175,55,0.4)] animate-bounce" 
                    : "border-rose-500 bg-rose-950/40 text-rose-400 shadow-[0_0_15px_rgba(239,68,68,0.4)] animate-bounce"
                }`}>
                  {isMilestone ? (
                    <Bell className="w-7 h-7" />
                  ) : isPositive ? (
                    <TrendingUp className="w-8 h-8" />
                  ) : (
                    <TrendingDown className="w-8 h-8" />
                  )}
                  {/* Outer pulse */}
                  <div className={`absolute inset-0 rounded-full animate-ping opacity-25 ${
                    isPositive ? "bg-gold-500" : "bg-rose-500"
                  }`}></div>
                </div>
              </div>

              <h2 className={`text-2xl font-serif font-black tracking-wider leading-tight ${
                isPositive ? "text-gold-300" : "text-rose-300"
              }`}>
                {isMilestone
                  ? (notification.milestoneLabel || 'PRICE MILESTONE TRIGGERED')
                  : notification.type === 'spike' 
                    ? "SUDDEN GOLD PRICE SPIKE" 
                    : "SUDDEN GOLD PRICE DROP"}
              </h2>
              <p className="text-[14px] font-cairo font-bold leading-none mt-1 text-white">
                {isMilestone
                  ? `${notification.assetLabel || 'Gold Rate'} • ${notification.type === 'milestone_above' ? 'تم الوصول إلى السعر المستهدف (صعود)' : 'تم الوصول إلى السعر المستهدف (هبوط)'}`
                  : notification.type === 'spike' 
                    ? "ارتفاع مفاجئ وسريع في أسعار الذهب بالسوق" 
                    : "انخفاض مفاجئ وسريع في أسعار الذهب بالسوق"}
              </p>
            </div>

            {/* Data details block */}
            <div className="my-6 py-4 px-6 rounded-xl bg-black/60 border border-white/5 space-y-4 z-10">
              {isMilestone ? (
                <div className="flex justify-between items-center">
                  <div className="text-left">
                    <span className="text-[8px] uppercase tracking-wider text-gray-500 block">
                      Target Milestone / السعر المستهدف
                    </span>
                    <span className="font-mono text-sm font-bold text-gray-200">
                      {(notification.targetPrice ?? notification.oldPrice).toFixed(decimals)} {currCode}
                    </span>
                  </div>

                  <div className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                    isPositive
                      ? "bg-emerald-950/60 text-emerald-400 border border-emerald-500/20"
                      : "bg-rose-950/60 text-rose-400 border border-rose-500/20"
                  }`}>
                    {notification.type === 'milestone_above' ? '≥ TARGET HIT' : '≤ TARGET HIT'}
                  </div>

                  <div className="text-right">
                    <span className="text-[8px] uppercase tracking-wider text-gray-500 block">
                      Triggered Live Rate / السعر الفعلي
                    </span>
                    <span className={`font-mono text-sm font-bold ${
                      isPositive ? "text-[#f7ef8a] gold-text-glow" : "text-rose-400"
                    }`}>
                      {notification.newPrice.toFixed(decimals)} {currCode}
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <div className="text-left">
                      <span className="text-[8px] uppercase tracking-wider text-gray-500 block">Baseline Rate / السعر المعتمد السابق</span>
                      <span className="font-mono text-sm text-gray-300">
                        ${notification.oldPrice.toFixed(2)} oz
                      </span>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                      notification.type === 'spike' 
                        ? "bg-emerald-950/60 text-emerald-400 border border-emerald-500/20" 
                        : "bg-rose-950/60 text-rose-400 border border-rose-500/20"
                    }`}>
                      {notification.type === 'spike' ? "+" : "-"}
                      {notification.percentChange.toFixed(2)}%
                      <span className="font-cairo text-[10px] pl-1 border-l border-white/10 ml-1">
                        {notification.type === 'spike' ? "ارتفاع" : "انخفاض"}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[8px] uppercase tracking-wider text-gray-500 block">Current Live Spot / السعر الحالي المباشر</span>
                      <span className={`font-mono text-sm font-bold ${
                        notification.type === 'spike' ? "text-[#f7ef8a] gold-text-glow" : "text-rose-400"
                      }`}>
                        ${notification.newPrice.toFixed(2)} oz
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-3 text-center">
                    <span className="text-[8.5px] uppercase tracking-wider text-gray-400 block mb-1">
                      OMR Ounce Value / القيمة المعادلة بالأونصة العمانية
                    </span>
                    <div className="flex justify-center items-baseline space-x-1.5 leading-none">
                      <span className="font-mono text-xl font-black text-white">
                        {(notification.newPrice * 0.3850).toFixed(3)}
                      </span>
                      <span className="text-[9px] text-gold-400 font-bold uppercase mr-2">OMR</span>
                      <span className="font-cairo text-xs text-gold-500 font-bold">
                        {forceArabicEastern((notification.newPrice * 0.3850).toFixed(3))} ر.ع.
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Verification & Closing Info */}
            <div className="space-y-1.5 z-10 text-gray-400 text-[10px]">
              <div className="flex items-center justify-center space-x-1">
                <ShieldAlert className="w-3.5 h-3.5 text-gold-500/60" />
                <span className="uppercase tracking-widest text-[8px] font-bold text-gray-400">
                  SYSTEM STATUS: LIVE SIGNAGE BROADCAST OVERRIDE
                </span>
              </div>
              <p className="font-cairo text-[9px] text-gray-500">
                تحديث تلقائي فوري لمعايير الشاشات الرقمية • انقر للإغلاق والعودة
              </p>
              <button 
                onClick={onClose}
                className="mt-2.5 bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 rounded-lg px-4 py-1.5 text-[10px] uppercase tracking-wider transition-all duration-200 cursor-pointer"
              >
                Dismiss / إغلاق التنبيه
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
