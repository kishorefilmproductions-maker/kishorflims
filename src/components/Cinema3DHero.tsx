import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CLAPPER_SCENES, ClapperScene, SOCIAL_LINKS } from '../data/kfpData';

interface Cinema3DHeroProps {
  onBackToMusic?: () => void;
  onEnquire: (subject?: string) => void;
  onExploreServices: () => void;
}

const LEFT_STRIP_SCENES = [
  'FILMS',
  'COMMERCIALS',
  'OTT',
  'MYTHOLOGY',
  'DIRECTION',
];

const RAIL_SCENES = [
  'FILMS',
  'TELEVISION',
  'MYTHOLOGY',
  'OTT',
  'COMMERCIALS',
  'MUSIC',
  'DIRECTION',
];

const CHEVRON_X_POSITIONS = [62, 148, 234, 320, 406, 492];

function formatTake(num: number): string {
  return String(num).padStart(2, '0');
}

/** Synthesizes a crisp, dry wooden clapperboard snap via Web Audio API. */
function synthesizeWoodenClap(ctx: AudioContext) {
  const now = ctx.currentTime;

  // 1. High-frequency hardwood transient crack (~48ms filtered white noise)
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

  // 3. Tight studio slapback at 14ms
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

function renderBoldWithAccentDot(bold: string) {
  if (bold.endsWith('.')) {
    return (
      <>
        {bold.slice(0, -1)}
        <span style={{ color: 'var(--acc)' }}>.</span>
      </>
    );
  }
  return bold;
}

export function Cinema3DHero({
  onEnquire,
  onExploreServices,
}: Cinema3DHeroProps) {
  const rightStageRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const holdStartRef = useRef<number | null>(null);
  const isHoldingRef = useRef(false);
  const soundOnRef = useRef(true);
  const timersRef = useRef<number[]>([]);

  const [sceneIdx, setSceneIdx] = useState<number>(0);
  const [take, setTake] = useState<number>(1);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSlamming, setIsSlamming] = useState<boolean>(false);
  const [clapBurstId, setClapBurstId] = useState<number>(0);
  const [sceneFlashId, setSceneFlashId] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [isFinePointer, setIsFinePointer] = useState<boolean>(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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

  // Subtle damped pointer tilt for clapperboard on desktop
  useEffect(() => {
    const stage = rightStageRef.current;
    if (!stage) return;

    const mqFine = window.matchMedia('(pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqFine.matches || mqReduced.matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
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
        tiltRef.current.style.setProperty('--slate-rx', `${(-curY * 7.5).toFixed(2)}deg`);
        tiltRef.current.style.setProperty('--slate-ry', `${(curX * 10.5).toFixed(2)}deg`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const executeClapImpact = useCallback(
    (advanceScene: boolean) => {
      setTake((prev) => prev + 1);
      setClapBurstId((prev) => prev + 1);

      if (advanceScene) {
        setSceneIdx((prev) => (prev + 1) % CLAPPER_SCENES.length);
        setSceneFlashId((prev) => prev + 1);
      }

      if (soundOnRef.current) {
        const ctx = ensureAudioContext();
        if (ctx) synthesizeWoodenClap(ctx);
      }

      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(25);
        } catch {
          // ignore
        }
      }

      const settleId = window.setTimeout(() => {
        setIsSlamming(false);
      }, 280);
      timersRef.current.push(settleId);
    },
    [ensureAudioContext]
  );

  const snapShut = useCallback(
    (advanceScene: boolean, delayBeforeImpactMs = 74) => {
      setIsOpen(false);
      setIsSlamming(true);
      const impactId = window.setTimeout(() => {
        executeClapImpact(advanceScene);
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
    ensureAudioContext();
    setIsSlamming(false);
    setIsOpen(true);
  }, [clearScheduledTimers, ensureAudioContext]);

  const endHold = useCallback(() => {
    if (!isHoldingRef.current) return;
    isHoldingRef.current = false;
    const heldMs = holdStartRef.current ? performance.now() - holdStartRef.current : 0;
    holdStartRef.current = null;

    if (heldMs < 150) {
      const flickId = window.setTimeout(() => {
        snapShut(true, 74);
      }, 105);
      timersRef.current.push(flickId);
    } else {
      snapShut(true, 74);
    }
  }, [snapShut]);

  const triggerMiniClap = useCallback(
    (advanceScene: boolean) => {
      clearScheduledTimers();
      isHoldingRef.current = false;
      ensureAudioContext();
      setIsSlamming(false);
      setIsOpen(true);

      const closeId = window.setTimeout(() => {
        snapShut(advanceScene, 68);
      }, 95);
      timersRef.current.push(closeId);
    },
    [clearScheduledTimers, ensureAudioContext, snapShut]
  );

  const handleSelectSceneByCode = useCallback(
    (sceneCode: string) => {
      const targetIdx = CLAPPER_SCENES.findIndex((s) => s.scene === sceneCode);
      if (targetIdx === -1) return;
      setSceneIdx(targetIdx);
      setSceneFlashId((prev) => prev + 1);
      triggerMiniClap(false);
    },
    [triggerMiniClap]
  );

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    beginHold();
  };

  const handleBoardPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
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

  const handleExploreClick = () => {
    const featured = document.getElementById('featured-cinema');
    if (featured) {
      featured.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onExploreServices();
  };

  const activeScene: ClapperScene = CLAPPER_SCENES[sceneIdx] ?? CLAPPER_SCENES[0];
  const takeLabel = formatTake(take);

  const stripScenes = LEFT_STRIP_SCENES.map((code) =>
    CLAPPER_SCENES.find((s) => s.scene === code)
  ).filter((s): s is ClapperScene => Boolean(s));

  const railScenes = RAIL_SCENES.map((code) =>
    CLAPPER_SCENES.find((s) => s.scene === code)
  ).filter((s): s is ClapperScene => Boolean(s));

  const socialItems = SOCIAL_LINKS.filter((s) =>
    ['Instagram', 'YouTube', 'LinkedIn'].includes(s.label)
  );

  return (
    <section
      id="films-top"
      aria-label="Kishore Film Productions Split-Screen Studio Hero"
      className="fhero"
    >
      {/* =========================================
          LEFT 55% FULL-BLEED SHARP-EDGED COVER PANEL
          ========================================= */}
      <div className="fhero__cover">
        {/* Multi-layer rich obsidian fallback behind images */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 82% 72% at 32% 40%, color-mix(in srgb, var(--acc) 22%, transparent) 0%, rgba(24,22,20,0.88) 54%, #0e0d0c 100%)',
          }}
        />

        {/* All 13 Stacked Crossfading Scene Backdrops */}
        {CLAPPER_SCENES.map((item, idx) => {
          const isCurrent = idx === sceneIdx;
          if (failedImages[item.index]) return null;
          return (
            <img
              key={item.index}
              src={item.image}
              alt={`${item.label} cinema showcase`}
              loading={idx <= 1 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [item.index]: true }))
              }
              className={`fhero__cover-img ${isCurrent ? 'is-active' : ''}`}
            />
          );
        })}

        {/* Subtle Film Grain Overlay */}
        <div aria-hidden="true" className="hero__grain" />

        {/* Rich Warm-Dark Left Scrim + Bottom Fade */}
        <div aria-hidden="true" className="fhero__scrim" />

        {/* Vertical Rotated Edge Label */}
        <div aria-hidden="true" className="fhero__vert hidden lg:flex">
          <span className="hero__vert-line" />
          <span className="hero__vert-text">Honouring Cinema</span>
          <span className="hero__vert-line" />
        </div>

        {/* Left Editorial Copy Overlay */}
        <div className="fhero__copy">
          {/* Eyebrow Row */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-5 sm:mb-7">
            <span className="fhero__eyebrow-pill">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              {activeScene.pill}
            </span>
            <span
              className="text-[#f5edd8]/30 font-light hidden sm:inline"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="font-mono-tab text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#cfc7b4]">
              Mumbai, India · Est. Dec 2017
            </span>
          </div>

          {/* Keyed Stacked H1 with 2.5px Vertical Accent Bar */}
          <div key={`title-${activeScene.index}`} className="fhero__headline-wrap panel-swap">
            <span aria-hidden="true" className="fhero__accent-rule" />
            <h1 className="fhero__title">
              <span className="fhero__title-thin">{activeScene.thin}</span>
              <span className="fhero__title-black">
                {renderBoldWithAccentDot(activeScene.bold)}
              </span>
            </h1>
          </div>

          {/* Lead Description */}
          <p key={`desc-${activeScene.index}`} className="fhero__lead panel-swap">
            {activeScene.desc}
          </p>

          {/* Primary Action Pills */}
          <div className="flex flex-wrap items-center gap-3 mt-6 sm:mt-8">
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--acc)',
                color: '#121110',
              }}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Explore Work
            </button>

            <button
              type="button"
              onClick={() => onEnquire(`Films & Production — ${activeScene.label}`)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase text-[#f5edd8] transition-all duration-200 hover:bg-[#f5edd8]/12 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              style={{ border: '1px solid rgba(245, 237, 216, 0.36)' }}
            >
              Enquire
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Category Strip STRICTLY Inside Left Panel */}
        <div className="fhero__strip">
          <div className="fhero__strip-inner">
            <div className="fhero__strip-tabs" role="tablist" aria-label="Featured film categories">
              {stripScenes.map((item) => {
                const isActive = item.scene === activeScene.scene;
                return (
                  <button
                    key={item.scene}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectSceneByCode(item.scene)}
                    className={`fhero__strip-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {item.scene}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => triggerMiniClap(true)}
              className="fhero__strip-cta"
            >
              Tap To Clap
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          RIGHT 45% OBSIDIAN STAGE + CLAPPERBOARD + RAIL
          ========================================= */}
      <div ref={rightStageRef} className="fhero__stage">
        {/* Warm Radial Accent Spotlight Glow Behind Clapperboard */}
        <div aria-hidden="true" className="fhero__stage-glow" />

        {/* Subtle Corner Sound Toggle */}
        <button
          type="button"
          onClick={() =>
            setSoundOn((prev) => {
              const next = !prev;
              if (next) ensureAudioContext();
              return next;
            })
          }
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute clapperboard sound' : 'Unmute clapperboard sound'}
          className="fhero__sound-btn"
        >
          {soundOn ? (
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{soundOn ? 'Sound' : 'Muted'}</span>
        </button>

        {/* Centered Interactive Hold-to-Open / Release-to-CLAP Clapperboard */}
        <div className="fhero__board-wrap">
          <div className="fhero__board-anchor">
            <div
              ref={tiltRef}
              className={`fhero__tilt ${isFinePointer ? 'is-tiltable' : ''}`}
            >
              <div className="slate-bob">
                <div className={`slate-lift ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    aria-label={`Interactive film clapperboard. Current scene ${activeScene.scene}, take ${takeLabel}. Hold and release to clap and switch scene.`}
                    onPointerDown={handleBoardPointerDown}
                    onPointerUp={handleBoardPointerUp}
                    onPointerCancel={handleBoardPointerUp}
                    onLostPointerCapture={handleBoardPointerUp}
                    onKeyDown={handleBoardKeyDown}
                    onKeyUp={handleBoardKeyUp}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`clapper fhero__clapper ${isOpen ? 'is-open' : ''} ${isSlamming ? 'is-slamming' : ''}`}
                  >
                    <span
                      key={clapBurstId}
                      className={`clapper__recoil ${clapBurstId > 0 ? 'has-clapped' : ''}`}
                    >
                      {/* Warm Accent Seam Impact Flash & Ripple */}
                      {clapBurstId > 0 && (
                        <span
                          key={`fx-${clapBurstId}`}
                          aria-hidden="true"
                          className="clapper__fx"
                        >
                          <span className="clapper__flash fhero__flash" />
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
                          <linearGradient id="fhSlateBodyGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#1d1b18" />
                            <stop offset="48%" stopColor="#141312" />
                            <stop offset="100%" stopColor="#0b0a09" />
                          </linearGradient>

                          <linearGradient id="fhSlateGlassSheen" x1="0" y1="0" x2="1" y2="0.85">
                            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                            <stop offset="34%" stopColor="rgba(245,237,216,0.03)" />
                            <stop offset="45%" stopColor="rgba(255,255,255,0.09)" />
                            <stop offset="53%" stopColor="rgba(245,237,216,0.02)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                          </linearGradient>

                          <linearGradient id="fhStickDarkGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#282623" />
                            <stop offset="18%" stopColor="#141312" />
                            <stop offset="86%" stopColor="#0c0b0a" />
                            <stop offset="100%" stopColor="#050504" />
                          </linearGradient>

                          <linearGradient id="fhAccentStripeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" style={{ stopColor: 'var(--acc)', stopOpacity: 1 }} />
                            <stop offset="55%" style={{ stopColor: 'var(--acc)', stopOpacity: 0.92 }} />
                            <stop offset="100%" style={{ stopColor: 'var(--acc)', stopOpacity: 0.68 }} />
                          </linearGradient>

                          <clipPath id="fhBottomStickClip">
                            <rect x="24" y="68" width="552" height="46" rx="2.5" />
                          </clipPath>

                          <clipPath id="fhSlateBodyClip">
                            <path d="M24 114 H576 V382 Q576 402 556 402 H44 Q24 402 24 382 Z" />
                          </clipPath>
                        </defs>

                        {/* Outer rim depth */}
                        <path
                          d="M22 114 H578 V384 Q578 405 556 405 H44 Q22 405 22 384 Z"
                          fill="#050504"
                        />

                        {/* Main matte obsidian acrylic slate */}
                        <g clipPath="url(#fhSlateBodyClip)">
                          <rect x="24" y="114" width="552" height="288" fill="url(#fhSlateBodyGrad)" />
                          <polygon
                            points="120,114 315,114 155,402 10,402"
                            fill="url(#fhSlateGlassSheen)"
                          />
                          <rect x="24" y="114" width="552" height="10" fill="rgba(0,0,0,0.52)" />
                        </g>

                        {/* 1.5px chamfered bevel rim */}
                        <path
                          d="M24.75 114.75 H575.25 V382 Q575.25 401.25 556 401.25 H44 Q24.75 401.25 24.75 382 Z"
                          stroke="rgba(245, 237, 216, 0.2)"
                          strokeWidth="1.5"
                          fill="none"
                        />

                        {/* STATIONARY BOTTOM CLAPPER STICK (Crisp Accent + Obsidian Chevrons) */}
                        <g clipPath="url(#fhBottomStickClip)">
                          <rect x="24" y="68" width="552" height="46" fill="url(#fhStickDarkGrad)" />
                          {CHEVRON_X_POSITIONS.map((x) => (
                            <polygon
                              key={`bot-${x}`}
                              points={`${x},68 ${x + 44},68 ${x + 76},114 ${x + 32},114`}
                              fill="url(#fhAccentStripeGrad)"
                            />
                          ))}
                          <rect x="24" y="68" width="552" height="2.2" fill="rgba(255,255,255,0.28)" />
                          <rect x="24" y="111" width="552" height="3" fill="rgba(0,0,0,0.6)" />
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
                        <g>
                          <line x1="48" y1="184" x2="552" y2="184" stroke="rgba(245,237,216,0.24)" strokeWidth="1.5" />
                          <line x1="48" y1="274" x2="552" y2="274" stroke="rgba(245,237,216,0.24)" strokeWidth="1.5" />
                          <line x1="48" y1="348" x2="552" y2="348" stroke="rgba(245,237,216,0.18)" strokeWidth="1.2" />
                          <line x1="176" y1="184" x2="176" y2="274" stroke="rgba(245,237,216,0.22)" strokeWidth="1.5" />
                          <line x1="418" y1="184" x2="418" y2="274" stroke="rgba(245,237,216,0.22)" strokeWidth="1.5" />
                          <line x1="316" y1="274" x2="316" y2="348" stroke="rgba(245,237,216,0.22)" strokeWidth="1.5" />
                        </g>

                        {/* Top Header */}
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

                        {/* Middle Labels */}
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

                        {/* ROLL */}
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

                        {/* Live SCENE */}
                        <text
                          key={`scene-${activeScene.scene}-${sceneFlashId}`}
                          className={
                            sceneFlashId > 0
                              ? 'clapper__scene-val is-updating'
                              : 'clapper__scene-val'
                          }
                          x="297"
                          y="252"
                          textAnchor="middle"
                          fill="#f5edd8"
                          fontSize={
                            activeScene.scene.length >= 11
                              ? '21'
                              : activeScene.scene.length >= 9
                                ? '25'
                                : '31'
                          }
                          fontWeight="900"
                          letterSpacing="1.2"
                          fontFamily="'Montserrat', sans-serif"
                        >
                          {activeScene.scene}
                        </text>

                        {/* Live TAKE */}
                        <text
                          key={`take-${take}`}
                          className={
                            take > 1
                              ? 'clapper__take-val is-updating'
                              : 'clapper__take-val'
                          }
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

                        {/* Lower Row */}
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

                        {/* Footer */}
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
                        <circle cx="542" cy="374" r="4" fill="var(--acc)" opacity="0.95" />
                        <circle cx="526" cy="374" r="2.2" fill="rgba(245,237,216,0.3)" />
                      </svg>

                      {/* LAYER 2: Movable Top Hinged Flap */}
                      <div
                        className={`clapper__arm ${isOpen ? 'is-open' : ''} ${isSlamming ? 'is-slamming' : ''}`}
                      >
                        <svg
                          viewBox="0 0 552 46"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                          className="clapper__arm-svg"
                        >
                          <defs>
                            <linearGradient id="fhTopStickDarkGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#322f2c" />
                              <stop offset="16%" stopColor="#171614" />
                              <stop offset="86%" stopColor="#0f0e0d" />
                              <stop offset="100%" stopColor="#060605" />
                            </linearGradient>

                            <linearGradient id="fhTopAccentGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" style={{ stopColor: 'var(--acc)', stopOpacity: 1 }} />
                              <stop offset="45%" style={{ stopColor: 'var(--acc)', stopOpacity: 0.94 }} />
                              <stop offset="100%" style={{ stopColor: 'var(--acc)', stopOpacity: 0.7 }} />
                            </linearGradient>

                            <clipPath id="fhTopStickClip">
                              <rect x="0" y="0" width="552" height="46" rx="2.5" />
                            </clipPath>
                          </defs>

                          <g clipPath="url(#fhTopStickClip)">
                            <rect x="0" y="0" width="552" height="46" fill="url(#fhTopStickDarkGrad)" />
                            {CHEVRON_X_POSITIONS.map((x) => {
                              const lx = x - 24;
                              return (
                                <polygon
                                  key={`top-${x}`}
                                  points={`${lx + 32},0 ${lx + 76},0 ${lx + 44},46 ${lx},46`}
                                  fill="url(#fhTopAccentGrad)"
                                />
                              );
                            })}
                            <rect x="0" y="0" width="552" height="3" fill="rgba(255,255,255,0.34)" />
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

                      {/* LAYER 3: Brushed Stainless-Steel Triangular Hinge Bracket + 3 Slotted Phillips Screws */}
                      <svg
                        className="clapper__hinge-svg"
                        viewBox="0 0 600 420"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="fhSteelBracketGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#ded9d0" />
                            <stop offset="32%" stopColor="#949088" />
                            <stop offset="68%" stopColor="#58544f" />
                            <stop offset="100%" stopColor="#bfb9ae" />
                          </linearGradient>
                          <radialGradient id="fhScrewHeadGrad" cx="35%" cy="32%" r="65%">
                            <stop offset="0%" stopColor="#f2eee6" />
                            <stop offset="55%" stopColor="#9a958c" />
                            <stop offset="100%" stopColor="#3c3935" />
                          </radialGradient>
                        </defs>

                        <path
                          d="M25 32 L106 94 L106 116 L25 116 Z"
                          fill="rgba(0,0,0,0.52)"
                          transform="translate(2,3)"
                        />
                        <path
                          d="M24 30 Q24 23 31 27 L101 88 Q106 92 106 99 V111 Q106 115 101 115 H29 Q24 115 24 110 Z"
                          fill="url(#fhSteelBracketGrad)"
                          stroke="rgba(255,250,240,0.42)"
                          strokeWidth="1"
                        />
                        <line x1="28" y1="54" x2="60" y2="54" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
                        <line x1="28" y1="74" x2="82" y2="74" stroke="rgba(0,0,0,0.14)" strokeWidth="0.7" />
                        <line x1="28" y1="92" x2="102" y2="92" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7" />

                        {/* Screw 1 */}
                        <circle cx="46" cy="62" r="9.5" fill="rgba(0,0,0,0.45)" />
                        <circle cx="46" cy="61.5" r="8.2" fill="url(#fhScrewHeadGrad)" stroke="rgba(20,19,18,0.6)" strokeWidth="0.8" />
                        <line x1="41.5" y1="61.5" x2="50.5" y2="61.5" stroke="#242220" strokeWidth="1.6" strokeLinecap="round" />
                        <line x1="46" y1="57" x2="46" y2="66" stroke="#242220" strokeWidth="1.6" strokeLinecap="round" />

                        {/* Screw 2 */}
                        <circle cx="44" cy="96" r="8.2" fill="rgba(0,0,0,0.42)" />
                        <circle cx="44" cy="95.5" r="7" fill="url(#fhScrewHeadGrad)" stroke="rgba(20,19,18,0.6)" strokeWidth="0.8" />
                        <line x1="40.5" y1="98.5" x2="47.5" y2="92.5" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />
                        <line x1="41" y1="92.5" x2="47" y2="98.5" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />

                        {/* Screw 3 */}
                        <circle cx="82" cy="96" r="8.2" fill="rgba(0,0,0,0.42)" />
                        <circle cx="82" cy="95.5" r="7" fill="url(#fhScrewHeadGrad)" stroke="rgba(20,19,18,0.6)" strokeWidth="0.8" />
                        <line x1="78.2" y1="95.5" x2="85.8" y2="95.5" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />
                        <line x1="82" y1="91.7" x2="82" y2="99.3" stroke="#242220" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Glowing Circular Rotating TAP TO CLAP Badge overlapping lower-right corner */}
            <button
              type="button"
              onClick={() => triggerMiniClap(true)}
              aria-label="Tap to clap and switch scene"
              className="fhero__badge"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full kfp-badge-spin"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="fheroClapBadgePath"
                    d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                  />
                </defs>
                <text
                  fill="#121110"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '8.7px',
                    fontWeight: 800,
                    letterSpacing: '0.16em',
                  }}
                >
                  <textPath href="#fheroClapBadgePath" startOffset="0%">
                    {'TAP TO CLAP · TAP TO CLAP · '}
                  </textPath>
                </text>
              </svg>
              <span className="fhero__badge-core">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </button>
          </div>

          {/* Elliptical Floor Shadow */}
          <div
            aria-hidden="true"
            className={`slate-shadow fhero__shadow ${isOpen ? 'is-open' : ''} ${isSlamming ? 'is-slamming' : ''}`}
          />
        </div>

        {/* Mobile Compact Horizontal CATEGORIES Pill Strip (<1024px) */}
        <div
          className="fhero__mobile-cats lg:hidden"
          role="tablist"
          aria-label="Production categories"
        >
          {railScenes.map((item) => {
            const isActive = item.scene === activeScene.scene;
            return (
              <button
                key={item.scene}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectSceneByCode(item.scene)}
                className={`fhero__mobile-pill ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Far-Right Desktop Utility Rail */}
        <aside className="fhero__rail hidden lg:flex" aria-label="Production categories and social links">
          <div className="flex flex-col items-end text-right my-auto">
            <span className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-3.5">
              Categories
            </span>
            <ul className="flex flex-col gap-2 items-end">
              {railScenes.map((item) => {
                const isActive = item.scene === activeScene.scene;
                return (
                  <li key={item.scene}>
                    <button
                      type="button"
                      onClick={() => handleSelectSceneByCode(item.scene)}
                      className={`inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'text-[var(--acc)]'
                          : 'text-[var(--cream)] hover:text-[var(--acc)]'
                      }`}
                    >
                      {item.label}
                      <ArrowUpRight
                        className="w-3.5 h-3.5"
                        style={{
                          color: isActive ? 'var(--acc)' : 'var(--faint)',
                        }}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom-Pinned Socials */}
          <div className="flex flex-col items-end gap-2">
            {socialItems.map((s) =>
              s.url ? (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--faint)] hover:text-[var(--acc)] transition-colors"
                >
                  {s.label}
                </a>
              ) : (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => onEnquire(`${s.label} — Studio Connect`)}
                  className="font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--faint)] hover:text-[var(--acc)] transition-colors cursor-pointer"
                >
                  {s.label}
                </button>
              )
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
