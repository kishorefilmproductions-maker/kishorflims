import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { FILM_FRAMES, FilmFrame } from '../data/kfpData';
import { MediaSlot, Reveal } from './KfPrimitives';

const REEL_DURATION_MS = 8000;
const TICK_MS = 100;

function formatTimecode(elapsedMs: number): string {
  const totalSec = Math.floor(elapsedMs / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const frames = Math.floor(((elapsedMs % 1000) / 1000) * 24);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `TC ${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

interface FilmsStageSectionProps {
  onWatchFrame: (frame: FilmFrame) => void;
  onShareFrame: (frame: FilmFrame) => void;
}

export function FilmsStageSection({
  onWatchFrame,
  onShareFrame,
}: FilmsStageSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isFrozen, setIsFrozen] = useState(false);

  const rowRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const frame = FILM_FRAMES[activeIdx];
  const segmentPct = Math.min(100, (elapsedMs / REEL_DURATION_MS) * 100);

  // Auto-advance segmented progress bar & live ticking timecode (100ms tick, pauses on hover)
  // NEVER scrolls the browser window or thumbnail strip automatically.
  useEffect(() => {
    if (isFrozen) return;
    const id = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + TICK_MS;
        if (next >= REEL_DURATION_MS) {
          setActiveIdx((cur) => (cur + 1) % FILM_FRAMES.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [isFrozen]);

  // Scroll ONLY the horizontal thumbnail strip itself — called solely on explicit user action
  const scrollThumbInsideRow = (idx: number) => {
    const row = rowRef.current;
    const el = thumbRefs.current[idx];
    if (!row || !el || row.scrollWidth <= row.clientWidth) return;
    const targetLeft = el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  const selectFrame = (idx: number) => {
    setActiveIdx(idx);
    setElapsedMs(0);
    window.requestAnimationFrame(() => scrollThumbInsideRow(idx));
  };

  const handlePrev = () => {
    selectFrame((activeIdx - 1 + FILM_FRAMES.length) % FILM_FRAMES.length);
  };

  const handleNext = () => {
    selectFrame((activeIdx + 1) % FILM_FRAMES.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="films"
      className="relative py-20 sm:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--bg)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="kfp-edge">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                style={{ color: 'var(--acc)' }}
              >
                03
              </span>
              <span
                className="w-8 h-px"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                35mm Reel
              </span>
            </div>
            <h2>
              <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                Music
              </span>
              <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                Teasers<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono-tab text-xs font-bold tracking-[0.14em] text-[var(--faint)]">
              <span className="text-[var(--cream)]">{frame.num}</span> / 06
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous film frame"
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                style={{
                  border: '1px solid var(--line-2)',
                  color: 'var(--cream)',
                }}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next film frame"
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                style={{
                  border: '1px solid var(--line-2)',
                  color: 'var(--cream)',
                }}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Full-Width #0e0d0c Rounded 35mm Filmstrip Frame (Hover-to-Freeze + Keyboard Arrows) */}
        <Reveal delay={80}>
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setIsFrozen(true)}
            onMouseLeave={() => setIsFrozen(false)}
            aria-label="Interactive 35mm filmstrip projector stage — use left and right arrow keys to switch reels"
            className="kfp-card-well rounded-[18px] overflow-hidden focus-visible:outline-offset-4"
            style={{ boxShadow: 'inset 0 0 0 1px var(--line), var(--shadow-lift)' }}
          >
            {/* Top Bar: Auto-Advancing 6-Segment Indicator + ● Type + Live Ticking TC */}
            <div
              className="film-stage__top px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4"
              style={{ borderBottom: '1px solid var(--line)' }}
            >
              <div className="film-segments flex items-center gap-2 flex-1 min-w-[160px] max-w-[320px]">
                {FILM_FRAMES.map((f, i) => {
                  const fillPct =
                    i < activeIdx ? 100 : i === activeIdx ? segmentPct : 0;
                  return (
                    <button
                      key={f.code}
                      type="button"
                      onClick={() => selectFrame(i)}
                      aria-label={`Select reel ${f.code} ${f.title}`}
                      className="relative h-1.5 flex-1 rounded-full overflow-hidden cursor-pointer"
                      style={{ backgroundColor: 'rgba(245, 237, 216, 0.14)' }}
                    >
                      <span
                        className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-100 ease-linear"
                        style={{
                          width: `${fillPct}%`,
                          backgroundColor: 'var(--acc)',
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="film-stage__hud flex items-center gap-4">
                <span
                  className="inline-flex items-center gap-2 font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--cream)] px-3 py-1 rounded-full"
                  style={{
                    border: '1px solid var(--line-2)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--acc)' }}
                    aria-hidden="true"
                  />
                  {frame.type}
                </span>
                <span className="font-mono-tab text-xs tracking-[0.12em] text-[var(--faint)] min-w-[120px] text-right">
                  {formatTimecode(elapsedMs)}
                </span>
              </div>
            </div>

            {/* Widescreen Stage — Pure 0.5s Opacity Crossfade (All 6 images stacked!) */}
            <div className="film-screen relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#0e0d0c]">
              {FILM_FRAMES.map((item, idx) => (
                <div
                  key={item.code}
                  aria-hidden={idx !== activeIdx}
                  className="absolute inset-0 transition-opacity duration-500 ease-out"
                  style={{
                    opacity: idx === activeIdx ? 1 : 0,
                    pointerEvents: 'none',
                  }}
                >
                  <MediaSlot
                    src={item.image}
                    alt={item.title}
                    slotCode={item.slotCode}
                    filter={item.filter}
                    className="w-full h-full"
                    fallbackTitle={item.title}
                  />
                </div>
              ))}

              {/* Warm Dark Cinema Scrims */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0e0d0c]/95 via-[#0e0d0c]/62 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/92 via-transparent to-[#0e0d0c]/25"
              />

              {/* Giant Outlined Ghost Index */}
              <div
                aria-hidden="true"
                className="kfp-ghost-strong absolute top-4 right-6 sm:right-10 text-[clamp(5.5rem,13vw,12rem)]"
              >
                {frame.num}
              </div>

              {/* Bottom Caption Overlay */}
              <div
                key={`copy-${frame.code}`}
                className="film-screen__scrim absolute inset-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-end kfp-stage-in"
              >
                <div className="film-screen__meta max-w-2xl">
                  <div
                    className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase mb-2"
                    style={{ color: 'var(--acc)' }}
                  >
                    Reel {frame.code} · {frame.type} ·{' '}
                    {isFrozen ? 'PAUSED' : 'AUTO-ADVANCE'}
                  </div>
                  <h3 className="film-screen__title text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#f5edd8] leading-tight mb-2">
                    {frame.title}
                  </h3>
                  <div className="text-xs sm:text-sm font-medium text-[#cfc7b4] mb-4">
                    {frame.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm lg:text-[15px] text-[#cfc7b4]/90 leading-relaxed mb-6 line-clamp-3 sm:line-clamp-none">
                    {frame.synopsis}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onWatchFrame(frame)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--acc)',
                        color: 'var(--ink)',
                      }}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Watch Now
                    </button>
                    <button
                      type="button"
                      onClick={() => onShareFrame(frame)}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase text-[#f5edd8] transition-colors hover:bg-[#f5edd8]/10 cursor-pointer"
                      style={{ border: '1px solid var(--line-3)' }}
                    >
                      Share
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion-Expanding 35mm Sprocket Filmstrip */}
            <div
              style={{
                borderTop: '1px solid var(--line)',
                backgroundColor: 'var(--well)',
              }}
            >
              <div className="kfp-sprockets" aria-hidden="true" />
              <div ref={rowRef} className="kfp-scroll-x overflow-x-auto px-4 sm:px-6 py-3">
                <div className="flex gap-3 min-w-[820px]">
                  {FILM_FRAMES.map((item, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={item.code}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => selectFrame(idx)}
                        className={`kfp-film-thumb group relative text-left rounded-xl overflow-hidden cursor-pointer flex flex-col justify-between h-[126px] ${
                          active ? 'is-active' : 'opacity-80'
                        }`}
                        style={{
                          backgroundColor: active
                            ? 'var(--surface-2)'
                            : 'var(--surface)',
                        }}
                      >
                        {/* Thumbnail Background Image */}
                        <div className="absolute inset-0">
                          <MediaSlot
                            src={item.image}
                            alt={item.title}
                            slotCode={item.code}
                            filter={item.filter}
                            className="w-full h-full"
                            imgClassName="group-hover:scale-105"
                            fallbackTitle={item.code}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/95 via-[#0e0d0c]/55 to-[#0e0d0c]/30"
                          />
                        </div>

                        {/* Top Film Code */}
                        <div className="relative z-10 flex items-center justify-between px-3 pt-2.5">
                          <span
                            className="font-mono-tab text-[10px] font-bold px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: active
                                ? 'var(--acc)'
                                : 'rgba(14,13,12,0.78)',
                              color: active ? 'var(--ink)' : '#f5edd8',
                            }}
                          >
                            {item.code}
                          </span>
                          {active && (
                            <span className="font-mono-tab text-[9px] font-bold tracking-[0.16em] uppercase text-[#f5edd8]/85">
                              {item.type}
                            </span>
                          )}
                        </div>

                        {/* Title Scales Smoothly 13px -> 19px */}
                        <div className="relative z-10 px-3 pb-3">
                          <div className="kfp-film-thumb__title font-bold leading-tight text-[#f5edd8] line-clamp-2">
                            {item.title}
                          </div>
                        </div>

                        {/* 4px Bottom Progress Bar Synced with Top Segment Bar */}
                        {active && (
                          <div
                            aria-hidden="true"
                            className="absolute left-0 right-0 bottom-0 h-[4px] bg-[#0e0d0c]/70 z-20"
                          >
                            <div
                              className="h-full transition-[width] duration-100 ease-linear"
                              style={{
                                width: `${segmentPct}%`,
                                backgroundColor: 'var(--acc)',
                              }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="kfp-sprockets" aria-hidden="true" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
