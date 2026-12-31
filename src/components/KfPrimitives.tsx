import React, { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/kfpData';

/* =========================================================
   Sharp Glowing Cream & Accent Crown KF Crest Mark
   Supports MEDIA_ASSETS.brandLogo with seamless SVG fallback
   ========================================================= */
export function KfCrownMark({ className = '' }: { className?: string }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const logoSrc = MEDIA_ASSETS.brandLogo.trim();
  const showLogoImg = Boolean(logoSrc) && !logoFailed;

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${className}`}
      style={{
        height: '44px',
        width: '52px',
        padding: showLogoImg ? '4px' : '3px',
        borderRadius: '10px',
        background: '#04070d',
        boxShadow: 'inset 0 0 0 1px rgba(245, 237, 216, 0.18)',
      }}
      aria-hidden="true"
    >
      {showLogoImg ? (
        <img
          src={logoSrc}
          alt="Kishore Film Productions"
          onError={() => setLogoFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <svg
          viewBox="0 0 44 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* 3-Peak Crown in Accent */}
          <path
            d="M11 14L14 7.5L19.5 11.8L22 5.5L24.5 11.8L30 7.5L33 14H11Z"
            fill="var(--acc)"
          />
          {/* Crisp KF Monogram in Cream */}
          <text
            x="22"
            y="31"
            textAnchor="middle"
            fill="#f5edd8"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 900,
              fontSize: '16px',
              letterSpacing: '-0.04em',
            }}
          >
            KF
          </text>
        </svg>
      )}
    </span>
  );
}

/* =========================================================
   Reusable Dark Obsidian Studio Media Slot
   Renders crisp object-cover image or intentional studio frame
   placeholder (never a broken image icon).
   ========================================================= */
export function MediaSlot({
  src,
  alt,
  slotCode,
  className = '',
  imgClassName = '',
  filter,
  fallbackTitle,
}: {
  src?: string;
  alt: string;
  slotCode?: string;
  className?: string;
  imgClassName?: string;
  filter?: string;
  fallbackTitle?: string;
}) {
  const [errored, setErrored] = useState(false);
  const cleanSrc = src?.trim() || '';

  useEffect(() => {
    setErrored(false);
  }, [cleanSrc]);

  const showPlaceholder = !cleanSrc || errored;

  return (
    <div className={`relative overflow-hidden bg-[#141312] ${className}`}>
      {!showPlaceholder ? (
        <img
          src={cleanSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setErrored(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
          style={filter ? { filter } : undefined}
        />
      ) : (
        <div
          className="relative w-full h-full flex flex-col items-center justify-center p-5 text-center text-[#f5edd8]"
          style={{
            backgroundColor: '#141312',
            backgroundImage:
              'linear-gradient(rgba(245,237,216,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,237,216,0.04) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {/* Fine Corner Crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#f5edd8]/28"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#f5edd8]/28"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-[#f5edd8]/28"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#f5edd8]/28"
          />

          <Film className="w-6 h-6 mb-2.5 text-[var(--acc)] opacity-75" />
          <span className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[#f5edd8]/80">
            {slotCode || 'MEDIA SLOT'}
          </span>
          {(fallbackTitle || alt) && (
            <span className="text-[11px] text-[#8f887a] mt-1 max-w-[26ch] line-clamp-2">
              {fallbackTitle || alt}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   Backwards-compatible alias for MediaSlot
   ========================================================= */
export function KfpMediaFrame(props: React.ComponentProps<typeof MediaSlot>) {
  return <MediaSlot {...props} />;
}

/* =========================================================
   Silky 3D Tilt Card + Subtle Warm Cursor Spotlight Gloss
   ========================================================= */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [gloss, setGloss] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`;
    setGloss({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
    setGloss((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: gloss.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${gloss.x}% ${gloss.y}%, rgba(245,237,216,0.14), transparent 60%)`,
        }}
      />
    </div>
  );
}

/* =========================================================
   IntersectionObserver Scroll Reveal Wrapper
   ========================================================= */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`kfp-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/* =========================================================
   IntersectionObserver Ease-Out Count-Up Stat
   ========================================================= */
export function CountUpValue({
  target,
  suffix = '',
  startFrom = 0,
  duration = 1400,
}: {
  target: number;
  suffix?: string;
  startFrom?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            const t0 = performance.now();
            const tick = (now: number) => {
              const p = Math.min(1, (now - t0) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(startFrom + (target - startFrom) * eased));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, startFrom, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

/* =========================================================
   Realistic Dark Vinyl Disc with 1:1 Circular var(--acc) Label
   ========================================================= */
export function VinylDisc({
  isPlaying,
  sizeClass = 'w-full h-full',
  labelTitle = 'PYAAR DI DRIFT',
  labelSub = 'KFP · 33⅓',
  sideLabel = 'SIDE A',
  compact = false,
  fastSpin = false,
}: {
  isPlaying: boolean;
  sizeClass?: string;
  labelTitle?: string;
  labelSub?: string;
  sideLabel?: string;
  compact?: boolean;
  fastSpin?: boolean;
}) {
  const spinCls = fastSpin ? 'kfp-vinyl-spin-deck' : 'kfp-vinyl-spin';
  return (
    <div
      className={`hero__disc kfp-vinyl relative aspect-square flex items-center justify-center select-none ${sizeClass} ${spinCls} ${
        isPlaying ? '' : 'kfp-vinyl-paused'
      }`}
      aria-hidden="true"
    >
      {/* Concentric hairline grooves */}
      <div className="absolute inset-[4%] rounded-full border border-[#f5edd8]/[0.08]" />
      <div className="absolute inset-[18%] rounded-full border border-[#f5edd8]/[0.05]" />
      <div className="absolute inset-[29%] rounded-full border border-[#f5edd8]/[0.08]" />

      {/* Strict 1:1 Circular var(--acc) Center Label */}
      <div
        className="hero__disc-label relative rounded-full flex flex-col items-center justify-center text-center"
        style={{
          backgroundColor: 'var(--acc)',
          color: '#121110',
          boxShadow:
            'inset 0 0 0 2px rgba(18,17,16,0.22), inset 0 0 28px rgba(0,0,0,0.16), 0 8px 28px rgba(0,0,0,0.55)',
        }}
      >
        {compact ? (
          <>
            <span className="text-[7px] font-black tracking-[0.18em] uppercase opacity-90">
              KF
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-[#121110] ring-1 ring-[#f5edd8]/40 mt-0.5" />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center leading-tight w-full">
            <span
              className="font-mono-tab font-bold tracking-[0.22em] uppercase opacity-80 mb-0.5"
              style={{ fontSize: 'clamp(6.5px, 0.65vw, 9px)' }}
            >
              {sideLabel}
            </span>
            <span
              className="font-black tracking-[0.1em] uppercase whitespace-nowrap"
              style={{ fontSize: 'clamp(7.5px, 0.72vw, 10px)' }}
            >
              KISHORE FILM
            </span>
            {/* Spindle hole */}
            <div
              className="rounded-full bg-[#121110] ring-2 ring-[#121110]/30 my-1 shadow-inner shrink-0"
              style={{ width: 'clamp(10px, 1vw, 16px)', height: 'clamp(10px, 1vw, 16px)' }}
            />
            <span
              className="font-extrabold tracking-[0.05em] uppercase line-clamp-1 max-w-[92%]"
              style={{ fontSize: 'clamp(6.5px, 0.62vw, 9px)' }}
            >
              {labelTitle}
            </span>
            <span
              className="font-mono-tab font-semibold opacity-80 mt-0.5 line-clamp-1 max-w-[90%]"
              style={{ fontSize: 'clamp(6px, 0.55vw, 8px)' }}
            >
              {labelSub}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
