import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react';

interface Cinema3DHeroProps {
  onBackToMusic: () => void;
  onEnquire: (subject?: string) => void;
  onExploreServices: () => void;
}

interface FloatingServiceWord {
  label: string;
  sceneText: string;
  depth: number;
  slot: string;
  scale: number;
  cluster: 'top' | 'bottom';
}

const SERVICE_WORDS: FloatingServiceWord[] = [
  { label: 'Films', sceneText: 'FILMS', depth: 1.35, slot: 'w-01', scale: 1.12, cluster: 'top' },
  { label: 'Television', sceneText: 'TELEVISION', depth: 0.9, slot: 'w-02', scale: 0.96, cluster: 'top' },
  { label: 'Mythological', sceneText: 'MYTHOLOGICAL', depth: 1.15, slot: 'w-03', scale: 0.9, cluster: 'top' },
  { label: 'OTT', sceneText: 'OTT', depth: 1.5, slot: 'w-04', scale: 1.24, cluster: 'top' },
  { label: 'Music', sceneText: 'MUSIC', depth: 1.05, slot: 'w-05', scale: 1.08, cluster: 'top' },
  { label: 'Commercials', sceneText: 'COMMERCIALS', depth: 0.85, slot: 'w-06', scale: 0.94, cluster: 'top' },
  { label: 'Direction', sceneText: 'DIRECTION', depth: 1.25, slot: 'w-07', scale: 1.04, cluster: 'bottom' },
  { label: 'Scripting', sceneText: 'SCRIPTING', depth: 0.95, slot: 'w-08', scale: 0.92, cluster: 'bottom' },
  { label: 'Editing', sceneText: 'EDITING', depth: 1.4, slot: 'w-09', scale: 1.06, cluster: 'bottom' },
  { label: 'Casting', sceneText: 'CASTING', depth: 1.0, slot: 'w-10', scale: 0.98, cluster: 'bottom' },
  { label: 'Locations', sceneText: 'LOCATIONS', depth: 1.2, slot: 'w-11', scale: 0.94, cluster: 'bottom' },
  { label: 'Promotions', sceneText: 'PROMOTIONS', depth: 0.88, slot: 'w-12', scale: 1.0, cluster: 'bottom' },
];

type CuePhase = 'idle' | 'holding' | 'clapped';

function formatTake(num: number): string {
  return String(num).padStart(2, '0');
}

/** Synthesizes a crisp, dry wooden clapperboard snap via Web Audio API. */
function synthesizeWoodenClap(ctx: AudioContext) {
  const now = ctx.currentTime;

  // 1. High-frequency hardwood transient crack (~46ms filtered white noise)
  const duration = 0.052;
  const sampleCount = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    const env = Math.pow(1 - i / sampleCount, 3.6);
    data[i] = (Math.random() * 2 - 1) * env;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(2450, now);
  bandpass.frequency.exponentialRampToValueAtTime(1800, now + 0.042);
  bandpass.Q.setValueAtTime(2.2, now);

  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.setValueAtTime(1150, now);

  const crackGain = ctx.createGain();
  crackGain.gain.setValueAtTime(0.92, now);
  crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);

  noise.connect(bandpass);
  bandpass.connect(highpass);
  highpass.connect(crackGain);
  crackGain.connect(ctx.destination);
  noise.start(now);

  // 2. Crisp short wooden body knock around 220Hz
  const bodyOsc = ctx.createOscillator();
  bodyOsc.type = 'triangle';
  bodyOsc.frequency.setValueAtTime(265, now);
  bodyOsc.frequency.exponentialRampToValueAtTime(185, now + 0.045);

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.42, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

  bodyOsc.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  bodyOsc.start(now);
  bodyOsc.stop(now + 0.056);

  // 3. Subtle secondary slap echo (tight studio slapback at 14ms)
  const snapOsc = ctx.createOscillator();
  snapOsc.type = 'square';
  snapOsc.frequency.setValueAtTime(1420, now);
  snapOsc.frequency.exponentialRampToValueAtTime(640, now + 0.016);

  const snapFilter = ctx.createBiquadFilter();
  snapFilter.type = 'bandpass';
  snapFilter.frequency.setValueAtTime(2100, now);
  snapFilter.Q.setValueAtTime(3.0, now);

  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.22, now);
  snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

  snapOsc.connect(snapFilter);
  snapFilter.connect(snapGain);
  snapGain.connect(ctx.destination);
  snapOsc.start(now);
  snapOsc.stop(now + 0.02);
}

/** Shared chevron geometry rendered on both top moving arm & bottom fixed stick. */
const CHEVRON_X_POSITIONS = [62, 148, 234, 320, 406, 492];

export function Cinema3DHero({
  onBackToMusic,
  onEnquire,
  onExploreServices,
}: Cinema3DHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const wordsLayerRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const holdStartRef = useRef<number | null>(null);
  const isHoldingRef = useRef(false);
  const soundOnRef = useRef(true);
  const timersRef = useRef<number[]>([]);

  const [selectedService, setSelectedService] = useState<string>('Films');
  const [take, setTake] = useState<number>(1);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSlamming, setIsSlamming] = useState<boolean>(false);
  const [clapBurstId, setClapBurstId] = useState<number>(0);
  const [sceneFlashId, setSceneFlashId] = useState<number>(0);
  const [cuePhase, setCuePhase] = useState<CuePhase>('idle');
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [isFinePointer, setIsFinePointer] = useState<boolean>(true);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => undefined);
      }
    };
  }, [clearScheduledTimers]);

  const ensureAudioContext = useCallback(() => {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtor();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => undefined);
    }
    return audioCtxRef.current;
  }, []);

  // Desktop damped pointer tilt for clapperboard + opposite subtle parallax on floating words
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mqFine = window.matchMedia('(pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqFine.matches || mqReduced.matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;

      if (tiltRef.current) {
        const rotY = curX * 11;
        const rotX = -curY * 8.5;
        tiltRef.current.style.setProperty('--slate-rx', `${rotX.toFixed(2)}deg`);
        tiltRef.current.style.setProperty('--slate-ry', `${rotY.toFixed(2)}deg`);
      }

      if (wordsLayerRef.current) {
        wordsLayerRef.current.style.setProperty('--px', `${(-curX * 16).toFixed(2)}px`);
        wordsLayerRef.current.style.setProperty('--py', `${(-curY * 12).toFixed(2)}px`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const executeClapImpact = useCallback(() => {
    setTake((prev) => prev + 1);
    setClapBurstId((prev) => prev + 1);
    setCuePhase('clapped');

    if (soundOnRef.current) {
      const ctx = ensureAudioContext();
      if (ctx) synthesizeWoodenClap(ctx);
    }

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(25);
      } catch {
        // Ignore vibration permission denials
      }
    }

    const settleId = window.setTimeout(() => {
      setIsSlamming(false);
    }, 280);
    const cueResetId = window.setTimeout(() => {
      setCuePhase((curr) => (curr === 'clapped' ? 'idle' : curr));
    }, 1350);

    timersRef.current.push(settleId, cueResetId);
  }, [ensureAudioContext]);

  const snapShut = useCallback(
    (delayBeforeImpactMs = 74) => {
      setIsOpen(false);
      setIsSlamming(true);
      const impactId = window.setTimeout(() => {
        executeClapImpact();
      }, delayBeforeImpactMs);
      timersRef.current.push(impactId);
    },
    [executeClapImpact]
  );

  const beginHold = useCallback(() => {
    if (isHoldingRef.current) return;
    clearScheduledTimers();
    isHoldingRef.current = true;
    holdStartRef.current = performance.now();
    // Unlock AudioContext immediately on pointer/key down
    ensureAudioContext();
    setIsSlamming(false);
    setIsOpen(true);
    setCuePhase('holding');
  }, [clearScheduledTimers, ensureAudioContext]);

  const endHold = useCallback(() => {
    if (!isHoldingRef.current) return;
    isHoldingRef.current = false;
    const heldMs = holdStartRef.current ? performance.now() - holdStartRef.current : 0;
    holdStartRef.current = null;

    // Quick tap (<150ms): flick open briefly for 110ms first, then snap shut!
    if (heldMs < 150) {
      const flickId = window.setTimeout(() => {
        snapShut(74);
      }, 110);
      timersRef.current.push(flickId);
    } else {
      snapShut(74);
    }
  }, [snapShut]);

  const triggerMiniClap = useCallback(() => {
    clearScheduledTimers();
    isHoldingRef.current = false;
    ensureAudioContext();
    setIsSlamming(false);
    setIsOpen(true);
    setCuePhase('holding');

    const closeId = window.setTimeout(() => {
      snapShut(68);
    }, 95);
    timersRef.current.push(closeId);
  }, [clearScheduledTimers, ensureAudioContext, snapShut]);

  const handleSelectWord = useCallback(
    (word: FloatingServiceWord) => {
      setSelectedService(word.label);
      setSceneFlashId((prev) => prev + 1);
      triggerMiniClap();
    },
    [triggerMiniClap]
  );

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors
    }
    beginHold();
  };

  const handleBoardPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore pointer capture errors
    }
    endHold();
  };

  const handleBoardKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat) beginHold();
    }
  };

  const handleBoardKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      endHold();
    }
  };

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) ensureAudioContext();
      return next;
    });
  };

  const activeWordObj =
    SERVICE_WORDS.find((w) => w.label === selectedService) ?? SERVICE_WORDS[0];
  const takeLabel = formatTake(take);

  const cueText =
    cuePhase === 'holding'
      ? 'Release to Snap!'
      : cuePhase === 'clapped'
        ? `CLAP! · TAKE ${takeLabel}`
        : 'Hold & Release to Clap';

  const topClusterWords = SERVICE_WORDS.filter((w) => w.cluster === 'top');
  const bottomClusterWords = SERVICE_WORDS.filter((w) => w.cluster === 'bottom');

  return (
    <section
      ref={heroRef}
      aria-label="Kishore Film Productions Interactive Clapperboard"
      className="slate-hero"
    >
      {/* Subtle atmospheric studio spotlight glow */}
      <div aria-hidden="true" className="slate-hero__glow" />

      {/* Top desktop/tablet eyebrow mark */}
      <div className="slate-hero__eyebrow">
        <span className="slate-hero__eyebrow-rule" aria-hidden="true" />
        <span>Films &amp; Production · Mumbai</span>
      </div>

      {/* Desktop & Tablet floating single-word interactive services (perimeter parallax) */}
      <div
        ref={wordsLayerRef}
        className="slate-words-field"
        aria-label="Production Capabilities"
      >
        {SERVICE_WORDS.map((word) => {
          const isActive = word.label === selectedService;
          return (
            <button
              key={word.label}
              type="button"
              onClick={() => handleSelectWord(word)}
              aria-pressed={isActive}
              style={
                {
                  '--depth': word.depth,
                  '--wscale': word.scale,
                } as React.CSSProperties
              }
              className={`slate-word slate-word--${word.slot} ${isActive ? 'is-active' : ''}`}
            >
              {word.label}
            </button>
          );
        })}
      </div>

      {/* Mobile top compact cluster (6 single-word pills) */}
      <div className="slate-mobile-cluster slate-mobile-cluster--top" aria-label="Production genres">
        {topClusterWords.map((word) => {
          const isActive = word.label === selectedService;
          return (
            <button
              key={word.label}
              type="button"
              onClick={() => handleSelectWord(word)}
              aria-pressed={isActive}
              className={`slate-mobile-word ${isActive ? 'is-active' : ''}`}
            >
              {word.label}
            </button>
          );
        })}
      </div>

      {/* Center Stage: Photorealistic Tactile SVG + CSS 3D Clapperboard */}
      <div className="slate-stage">
        <div
          ref={tiltRef}
          className={`slate-tilt ${isFinePointer ? 'is-tiltable' : ''}`}
        >
          <div className="slate-bob">
            <div
              className={`slate-lift ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                aria-label={`Interactive film clapperboard. Current scene ${activeWordObj.sceneText}, take ${takeLabel}. Hold and release to clap.`}
                onPointerDown={handleBoardPointerDown}
                onPointerUp={handleBoardPointerUp}
                onPointerCancel={handleBoardPointerUp}
                onLostPointerCapture={handleBoardPointerUp}
                onKeyDown={handleBoardKeyDown}
                onKeyUp={handleBoardKeyUp}
                onContextMenu={(e) => e.preventDefault()}
                className={`clapper ${isOpen ? 'is-open' : ''} ${isSlamming ? 'is-slamming' : ''}`}
              >
                {/* Keyed recoil wrapper ensures every clap replays the crisp shake cleanly */}
                <span
                  key={clapBurstId}
                  className={`clapper__recoil ${clapBurstId > 0 ? 'has-clapped' : ''}`}
                >
                  {/* Impact Seam Flash & Radial Soundwave Ripple (re-mounted per clap) */}
                  {clapBurstId > 0 && (
                    <span
                      key={`fx-${clapBurstId}`}
                      aria-hidden="true"
                      className="clapper__fx"
                    >
                      <span className="clapper__flash" />
                      <span className="clapper__ripple" />
                      <span className="clapper__ripple clapper__ripple--outer" />
                    </span>
                  )}

                  {/* LAYER 1: Stationary Bottom Stick + Matte Acrylic Slate Body */}
                  <svg
                    className="clapper__base-svg"
                    viewBox="0 0 600 420"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <defs>
                      {/* Matte obsidian acrylic body gradient */}
                      <linearGradient id="slateBodyGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#1b1a18" />
                        <stop offset="48%" stopColor="#141312" />
                        <stop offset="100%" stopColor="#0b0a09" />
                      </linearGradient>

                      {/* Diagonal subtle glass sheen */}
                      <linearGradient id="slateGlassSheen" x1="0" y1="0" x2="1" y2="0.85">
                        <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="32%" stopColor="rgba(245,237,216,0.035)" />
                        <stop offset="44%" stopColor="rgba(255,255,255,0.09)" />
                        <stop offset="52%" stopColor="rgba(245,237,216,0.025)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                      </linearGradient>

                      {/* Stationary lower wood bar bevel */}
                      <linearGradient id="stickDarkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#262422" />
                        <stop offset="18%" stopColor="#151413" />
                        <stop offset="86%" stopColor="#0d0c0b" />
                        <stop offset="100%" stopColor="#050504" />
                      </linearGradient>

                      {/* Cream stripe bevel gradient */}
                      <linearGradient id="creamStripeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fbf5e6" />
                        <stop offset="48%" stopColor="#f5edd8" />
                        <stop offset="100%" stopColor="#cfc5ae" />
                      </linearGradient>

                      {/* Micro-grain acrylic surface texture */}
                      <filter id="slateNoise" x="0%" y="0%" width="100%" height="100%">
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.85"
                          numOctaves="3"
                          stitchTiles="stitch"
                        />
                        <feColorMatrix type="saturate" values="0" />
                        <feComponentTransfer>
                          <feFuncA type="linear" slope="0.065" />
                        </feComponentTransfer>
                        <feBlend in="SourceGraphic" mode="overlay" />
                      </filter>

                      {/* Clip path for lower chevron stick */}
                      <clipPath id="bottomStickClip">
                        <rect x="24" y="68" width="552" height="46" rx="2.5" />
                      </clipPath>

                      {/* Clip path for main slate body */}
                      <clipPath id="slateBodyClip">
                        <path d="M24 114 H576 V382 Q576 402 556 402 H44 Q24 402 24 382 Z" />
                      </clipPath>
                    </defs>

                    {/* Outer subtle dark edge thickness behind body */}
                    <path
                      d="M22 114 H578 V384 Q578 405 556 405 H44 Q22 405 22 384 Z"
                      fill="#050504"
                    />

                    {/* Main matte-acrylic slate body */}
                    <g clipPath="url(#slateBodyClip)">
                      <rect x="24" y="114" width="552" height="288" fill="url(#slateBodyGrad)" />
                      {/* Fine micro-grain noise pass */}
                      <rect
                        x="24"
                        y="114"
                        width="552"
                        height="288"
                        fill="#141312"
                        opacity="0.48"
                        filter="url(#slateNoise)"
                      />
                      {/* Subtle specular diagonal reflection */}
                      <polygon
                        points="120,114 315,114 155,402 10,402"
                        fill="url(#slateGlassSheen)"
                      />
                      {/* Top seam ambient shadow directly under stationary stick */}
                      <rect x="24" y="114" width="552" height="10" fill="rgba(0,0,0,0.48)" />
                    </g>

                    {/* 1.5px chamfered cream-tinted rim bevel */}
                    <path
                      d="M24.75 114.75 H575.25 V382 Q575.25 401.25 556 401.25 H44 Q24.75 401.25 24.75 382 Z"
                      stroke="rgba(245, 237, 216, 0.2)"
                      strokeWidth="1.5"
                      fill="none"
                    />

                    {/* STATIONARY BOTTOM CLAPPER STICK */}
                    <g clipPath="url(#bottomStickClip)">
                      <rect x="24" y="68" width="552" height="46" fill="url(#stickDarkGrad)" />
                      {/* Interlocking diagonal cream stripes leaning right (opposite top flap) */}
                      {CHEVRON_X_POSITIONS.map((x) => (
                        <polygon
                          key={`bot-${x}`}
                          points={`${x},68 ${x + 44},68 ${x + 76},114 ${x + 32},114`}
                          fill="url(#creamStripeGrad)"
                        />
                      ))}
                      {/* Subtle bevel edge highlight on impact seam */}
                      <rect x="24" y="68" width="552" height="2" fill="rgba(255,255,255,0.22)" />
                      <rect x="24" y="111" width="552" height="3" fill="rgba(0,0,0,0.58)" />
                    </g>
                    <rect
                      x="24.5"
                      y="68.5"
                      width="551"
                      height="45"
                      rx="2"
                      stroke="rgba(245, 237, 216, 0.16)"
                      strokeWidth="1"
                    />

                    {/* PRINTED PRODUCTION GRID */}
                    <g className="clapper__grid-lines">
                      {/* Horizontal dividers */}
                      <line x1="48" y1="184" x2="552" y2="184" stroke="rgba(245,237,216,0.26)" strokeWidth="1.5" />
                      <line x1="48" y1="274" x2="552" y2="274" stroke="rgba(245,237,216,0.26)" strokeWidth="1.5" />
                      <line x1="48" y1="348" x2="552" y2="348" stroke="rgba(245,237,216,0.18)" strokeWidth="1.2" />
                      {/* Middle row vertical dividers: ROLL | SCENE | TAKE */}
                      <line x1="176" y1="184" x2="176" y2="274" stroke="rgba(245,237,216,0.24)" strokeWidth="1.5" />
                      <line x1="418" y1="184" x2="418" y2="274" stroke="rgba(245,237,216,0.24)" strokeWidth="1.5" />
                      {/* Lower row vertical divider: DIRECTOR | CAMERA */}
                      <line x1="316" y1="274" x2="316" y2="348" stroke="rgba(245,237,216,0.24)" strokeWidth="1.5" />
                    </g>

                    {/* Top Production Header */}
                    <text
                      x="54"
                      y="141"
                      fill="rgba(245,237,216,0.52)"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="2.8"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      PRODUCTION
                    </text>
                    <text
                      x="54"
                      y="170"
                      fill="#f5edd8"
                      fontSize="24"
                      fontWeight="900"
                      letterSpacing="1.6"
                      fontFamily="'Montserrat', sans-serif"
                    >
                      KISHORE FILM PRODUCTIONS
                    </text>

                    {/* Middle Row Labels */}
                    <text
                      x="54"
                      y="206"
                      fill="rgba(245,237,216,0.5)"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="2.6"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      ROLL
                    </text>
                    <text
                      x="194"
                      y="206"
                      fill="rgba(245,237,216,0.5)"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="2.6"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      SCENE
                    </text>
                    <text
                      x="436"
                      y="206"
                      fill="rgba(245,237,216,0.5)"
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="2.6"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      TAKE
                    </text>

                    {/* ROLL Value */}
                    <text
                      x="112"
                      y="255"
                      textAnchor="middle"
                      fill="#f5edd8"
                      fontSize="38"
                      fontWeight="800"
                      letterSpacing="1"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      A01
                    </text>

                    {/* Live SCENE Value (updates on floating word click) */}
                    <text
                      key={`scene-${activeWordObj.sceneText}-${sceneFlashId}`}
                      className={sceneFlashId > 0 ? 'clapper__scene-val is-updating' : 'clapper__scene-val'}
                      x="297"
                      y="252"
                      textAnchor="middle"
                      fill="#f5edd8"
                      fontSize={activeWordObj.sceneText.length >= 11 ? '22' : activeWordObj.sceneText.length >= 8 ? '26' : '32'}
                      fontWeight="900"
                      letterSpacing="1.2"
                      fontFamily="'Montserrat', sans-serif"
                    >
                      {activeWordObj.sceneText}
                    </text>

                    {/* Live TAKE Value (increments on every clap) */}
                    <text
                      key={`take-${take}`}
                      className={take > 1 ? 'clapper__take-val is-updating' : 'clapper__take-val'}
                      x="492"
                      y="255"
                      textAnchor="middle"
                      fill="var(--acc)"
                      fontSize="40"
                      fontWeight="800"
                      letterSpacing="1"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      {takeLabel}
                    </text>

                    {/* Lower Row: DIRECTOR | CAMERA */}
                    <text
                      x="54"
                      y="296"
                      fill="rgba(245,237,216,0.5)"
                      fontSize="10.5"
                      fontWeight="700"
                      letterSpacing="2.4"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      DIRECTOR
                    </text>
                    <text
                      x="54"
                      y="328"
                      fill="#f5edd8"
                      fontSize="17"
                      fontWeight="800"
                      letterSpacing="0.8"
                      fontFamily="'Montserrat', sans-serif"
                    >
                      KARISHMA · AKSHAT
                    </text>

                    <text
                      x="334"
                      y="296"
                      fill="rgba(245,237,216,0.5)"
                      fontSize="10.5"
                      fontWeight="700"
                      letterSpacing="2.4"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      CAMERA
                    </text>
                    <text
                      x="334"
                      y="328"
                      fill="#f5edd8"
                      fontSize="17"
                      fontWeight="800"
                      letterSpacing="0.8"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      4K · ANAMORPHIC
                    </text>

                    {/* Footer Strip */}
                    <text
                      x="54"
                      y="378"
                      fill="rgba(245,237,216,0.62)"
                      fontSize="11.5"
                      fontWeight="700"
                      letterSpacing="3"
                      fontFamily="'JetBrains Mono', ui-monospace, monospace"
                    >
                      MUMBAI, INDIA · EST. DEC 2017
                    </text>

                    {/* Corner micro-accent tick */}
                    <circle cx="542" cy="374" r="4" fill="var(--acc)" opacity="0.9" />
                    <circle cx="526" cy="374" r="2.2" fill="rgba(245,237,216,0.28)" />
                  </svg>

                  {/* LAYER 2: Movable Top Hinged Flap (pivots cleanly at transform-origin: 4% 88%) */}
                  <div className={`clapper__arm ${isOpen ? 'is-open' : ''} ${isSlamming ? 'is-slamming' : ''}`}>
                    <svg
                      viewBox="0 0 552 46"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="clapper__arm-svg"
                    >
                      <defs>
                        <linearGradient id="topStickDarkGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#312f2c" />
                          <stop offset="16%" stopColor="#191816" />
                          <stop offset="86%" stopColor="#0f0e0d" />
                          <stop offset="100%" stopColor="#060605" />
                        </linearGradient>

                        <linearGradient id="topCreamGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#fffaf0" />
                          <stop offset="35%" stopColor="#f5edd8" />
                          <stop offset="100%" stopColor="#d3c9b2" />
                        </linearGradient>

                        <clipPath id="topStickClip">
                          <rect x="0" y="0" width="552" height="46" rx="2.5" />
                        </clipPath>
                      </defs>

                      <g clipPath="url(#topStickClip)">
                        <rect x="0" y="0" width="552" height="46" fill="url(#topStickDarkGrad)" />
                        {/* Opposite-angle cream chevrons leaning left (x shifted -24 relative to base) */}
                        {CHEVRON_X_POSITIONS.map((x) => {
                          const lx = x - 24;
                          return (
                            <polygon
                              key={`top-${x}`}
                              points={`${lx + 32},0 ${lx + 76},0 ${lx + 44},46 ${lx},46`}
                              fill="url(#topCreamGrad)"
                            />
                          );
                        })}
                        {/* Crisp specular catchlight across top edge bevel */}
                        <rect x="0" y="0" width="552" height="3" fill="rgba(255,255,255,0.34)" />
                        {/* Bottom inner edge shadow */}
                        <rect x="0" y="42.5" width="552" height="3.5" fill="rgba(0,0,0,0.62)" />
                      </g>

                      <rect
                        x="0.5"
                        y="0.5"
                        width="551"
                        height="45"
                        rx="2.5"
                        stroke="rgba(245, 237, 216, 0.24)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  {/* LAYER 3: Brushed Stainless-Steel Triangular Hinge Bracket (above pivot) */}
                  <svg
                    className="clapper__hinge-svg"
                    viewBox="0 0 600 420"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="steelBracketGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#d9d4cb" />
                        <stop offset="32%" stopColor="#949088" />
                        <stop offset="68%" stopColor="#58544f" />
                        <stop offset="100%" stopColor="#bfb9ae" />
                      </linearGradient>
                      <radialGradient id="screwHeadGrad" cx="35%" cy="32%" r="65%">
                        <stop offset="0%" stopColor="#f2eee6" />
                        <stop offset="55%" stopColor="#9a958c" />
                        <stop offset="100%" stopColor="#3c3935" />
                      </radialGradient>
                    </defs>

                    {/* Soft contact drop shadow behind bracket */}
                    <path
                      d="M25 32 L106 94 L106 116 L25 116 Z"
                      fill="rgba(0,0,0,0.52)"
                      transform="translate(2,3)"
                    />

                    {/* Brushed steel triangular hinge plate */}
                    <path
                      d="M24 30 Q24 23 31 27 L101 88 Q106 92 106 99 V111 Q106 115 101 115 H29 Q24 115 24 110 Z"
                      fill="url(#steelBracketGrad)"
                      stroke="rgba(255,250,240,0.42)"
                      strokeWidth="1"
                    />
                    {/* Subtle brushed horizontal grain lines */}
                    <line x1="28" y1="54" x2="60" y2="54" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
                    <line x1="28" y1="74" x2="82" y2="74" stroke="rgba(0,0,0,0.14)" strokeWidth="0.7" />
                    <line x1="28" y1="92" x2="102" y2="92" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7" />

                    {/* Screw 1: Main top-left pivot bolt */}
                    <circle cx="46" cy="62" r="9.5" fill="rgba(0,0,0,0.45)" />
                    <circle cx="46" cy="61.5" r="8.2" fill="url(#screwHeadGrad)" stroke="rgba(20,19,18,0.6)" strokeWidth="0.8" />
                    <line x1="41.5" y1="61.5" x2="50.5" y2="61.5" stroke="#242220" strokeWidth="1.6" strokeLinecap="round" />
                    <line x1="46" y1="57" x2="46" y2="66" stroke="#242220" strokeWidth="1.6" strokeLinecap="round" />

                    {/* Screw 2: Bottom-left anchor screw */}
                    <circle cx="44" cy="96" r="8.2" fill="rgba(0,0,0,0.42)" />
                    <circle cx="44" cy="95.5" r="7" fill="url(#screwHeadGrad)" stroke="rgba(20,19,18,0.6)" strokeWidth="0.8" />
                    <line x1="40.5" y1="98.5" x2="47.5" y2="92.5" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="41" y1="92.5" x2="47" y2="98.5" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />

                    {/* Screw 3: Right anchor screw */}
                    <circle cx="82" cy="96" r="8.2" fill="rgba(0,0,0,0.42)" />
                    <circle cx="82" cy="95.5" r="7" fill="url(#screwHeadGrad)" stroke="rgba(20,19,18,0.6)" strokeWidth="0.8" />
                    <line x1="78.2" y1="95.5" x2="85.8" y2="95.5" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="82" y1="91.7" x2="82" y2="99.3" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Breathing elliptical floor shadow beneath floating board */}
        <div
          aria-hidden="true"
          className={`slate-shadow ${isOpen ? 'is-open' : ''} ${isSlamming ? 'is-slamming' : ''}`}
        />

        {/* Interactive micro-cue pill */}
        <div
          className={`slate-cue ${cuePhase === 'holding' ? 'is-holding' : ''} ${cuePhase === 'clapped' ? 'is-clapped' : ''}`}
          aria-live="polite"
        >
          <span className="slate-cue__dot" aria-hidden="true" />
          <span>{cueText}</span>
        </div>
      </div>

      {/* Mobile bottom compact cluster (6 single-word pills) */}
      <div className="slate-mobile-cluster slate-mobile-cluster--bottom" aria-label="Production services">
        {bottomClusterWords.map((word) => {
          const isActive = word.label === selectedService;
          return (
            <button
              key={word.label}
              type="button"
              onClick={() => handleSelectWord(word)}
              aria-pressed={isActive}
              className={`slate-mobile-word ${isActive ? 'is-active' : ''}`}
            >
              {word.label}
            </button>
          );
        })}
      </div>

      {/* Minimal Corner HUD */}
      <div className="slate-hud">
        <div className="slate-hud__group">
          <button
            type="button"
            onClick={onBackToMusic}
            className="slate-pill"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Music</span>
          </button>
          <button
            type="button"
            onClick={() => onEnquire(`Films & Production — ${selectedService}`)}
            className="slate-pill slate-pill--accent"
          >
            <span>Enquire</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="slate-hud__group slate-hud__group--right">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className={`slate-pill ${soundOn ? 'is-sound-on' : ''}`}
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={onExploreServices}
            className="slate-explore"
          >
            <span>Explore Services</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
