import React, { useEffect, useRef, useState } from 'react';
import { AdnexGoldEmblem } from './AdnexGoldEmblem';

interface SplashScreenProps {
  isAr?: boolean;
  onComplete: () => void;
}

/**
 * Auto-Dismissing Luxury Web-App Splash Screen (Zero Stuck State).
 * Uses a ref-stabilized completion callback with an empty-dependency effect so parent re-renders
 * (such as 1-second live clock ticks) NEVER reset the 1.5s auto-dismiss timer.
 * Renders the pure borderless die-cut ADNEX 3D Gold Crest directly on deep velvet with zero boxes/rings.
 */
export const SplashScreen: React.FC<SplashScreenProps> = ({ isAr = false, onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const dismissedRef = useRef(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fadeDelayMs = prefersReduced ? 450 : 1500;
    const unmountDelayMs = prefersReduced ? 700 : 1950;

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, fadeDelayMs);

    const unmountTimer = window.setTimeout(() => {
      if (!dismissedRef.current) {
        dismissedRef.current = true;
        onCompleteRef.current();
      }
    }, unmountDelayMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  const handleImmediateDismiss = () => {
    if (dismissedRef.current) return;
    setFadingOut(true);
    window.setTimeout(() => {
      if (!dismissedRef.current) {
        dismissedRef.current = true;
        onCompleteRef.current();
      }
    }, 240);
  };

  return (
    <div
      role="status"
      aria-label="Maison ADNEX Loading"
      onClick={handleImmediateDismiss}
      className={`saas-no-outlines fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 overflow-hidden transition-opacity duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 36%, #2A050B 0%, #140D0B 48%, #090707 88%, #050404 100%)',
      }}
    >
      {/* Subtle Golden Ambient Shimmer Sweep */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -inset-y-24 -left-1/2 w-[200%] opacity-20 animate-splash-shimmer"
          style={{
            background:
              'linear-gradient(110deg, transparent 36%, rgba(212, 175, 55, 0.34) 48%, rgba(245, 224, 152, 0.52) 50%, rgba(212, 175, 55, 0.25) 52%, transparent 64%)',
          }}
        />
      </div>

      {/* Subtle Ambient Champagne Halo behind Pure Die-Cut Sticker Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.32) 0%, rgba(42, 5, 11, 0) 72%)',
        }}
      />

      {/* Centerpiece Pure Die-Cut Sticker Crest (NO outer box, NO circle, NO ring) */}
      <div
        className={`relative z-10 flex flex-col items-center text-center space-y-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          fadingOut ? 'scale-105' : 'scale-100 animate-splash-rise'
        }`}
      >
        <AdnexGoldEmblem className="w-24 h-32 sm:w-28 sm:h-36 drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]" />

        {/* Brand Wordmark & Arabic Calligraphy */}
        <div className="space-y-1.5">
          <h1 className="font-editorial-serif font-semibold text-2xl sm:text-4xl tracking-[0.26em] text-[#F5F3EF] uppercase">
            ADNEX JEWELLERY
          </h1>
          <p
            dir="rtl"
            className="font-amiri text-xl sm:text-2xl tracking-normal"
            style={{
              background: 'linear-gradient(135deg, #B89128 0%, #F5E29C 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            أدنيكس للمجوهرات
          </p>
        </div>

        {/* Subtitle & Shimmering 1.5s Progress Rule */}
        <div className="space-y-3 pt-1 flex flex-col items-center">
          <p className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.32em] uppercase text-[#DFC8A6]/90">
            {isAr ? 'أدنيكس للمجوهرات • مسقط، عُمان' : 'ADNEX JEWELLERY SIGNAGE • MUSCAT, OMAN'}
          </p>

          <div className="w-44 sm:w-56 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full animate-splash-progress"
              style={{
                background: 'linear-gradient(90deg, #8C6A1B 0%, #F5E29C 55%, #D4AF37 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
