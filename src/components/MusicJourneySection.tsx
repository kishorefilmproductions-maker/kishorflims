import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { JOURNEY_STOPS } from '../data/kfpData';
import { MediaSlot, Reveal } from './KfPrimitives';

interface MusicJourneySectionProps {
  onEnquireMusic: (subject: string) => void;
}

export function MusicJourneySection({
  onEnquireMusic,
}: MusicJourneySectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const [linePath, setLinePath] = useState('');
  const [pathLength, setPathLength] = useState(1000);
  const [svgSize, setSvgSize] = useState({ w: 1200, h: 186 });

  const stop = JOURNEY_STOPS[activeIdx];
  const progressRatio = (activeIdx + 1) / JOURNEY_STOPS.length;

  const recomputePath = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const pts: { x: number; y: number }[] = [];

    dotRefs.current.forEach((dot) => {
      if (!dot) return;
      const dRect = dot.getBoundingClientRect();
      pts.push({
        x: dRect.left - cRect.left + dRect.width / 2,
        y: dRect.top - cRect.top + dRect.height / 2,
      });
    });

    if (pts.length < 2) return;
    setSvgSize({
      w: Math.max(container.scrollWidth, cRect.width),
      h: Math.max(container.scrollHeight, cRect.height),
    });

    setLinePath(
      pts
        .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(' ')
    );
  }, []);

  useLayoutEffect(() => {
    recomputePath();
    const container = trackRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => recomputePath());
    ro.observe(container);
    window.addEventListener('resize', recomputePath);
    const t = window.setTimeout(recomputePath, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputePath);
      window.clearTimeout(t);
    };
  }, [recomputePath]);

  useEffect(() => {
    if (pathRef.current) {
      try {
        setPathLength(pathRef.current.getTotalLength());
      } catch {
        // ignore
      }
    }
  }, [linePath]);

  useEffect(() => {
    if (!autoPlay || isHoveringCard) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % JOURNEY_STOPS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [autoPlay, isHoveringCard]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + JOURNEY_STOPS.length) % JOURNEY_STOPS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % JOURNEY_STOPS.length);
  };

  const dashOffset = pathLength * (1 - activeIdx / (JOURNEY_STOPS.length - 1));

  return (
    <section
      id="music-journey"
      className="relative py-20 sm:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--well)',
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
                02
              </span>
              <span
                className="w-8 h-px"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                Only Music · 8-Stop Showcase
              </span>
            </div>
            <h2>
              <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                Music
              </span>
              <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                Journey<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono-tab text-xs font-bold tracking-[0.12em] text-[var(--faint)]">
              <span className="text-[var(--cream)]">{stop.num}</span> / 08 Showcases
            </span>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-all cursor-pointer whitespace-nowrap"
              style={
                autoPlay
                  ? { backgroundColor: 'var(--acc)', color: 'var(--ink)' }
                  : {
                      backgroundColor: 'var(--surface)',
                      color: 'var(--cream)',
                      boxShadow: 'inset 0 0 0 1px var(--line-2)',
                    }
              }
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  {isHoveringCard ? 'Paused (Hover)' : 'Auto-Play'}
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Paused
                </>
              )}
            </button>
          </div>
        </Reveal>

        {/* Full-Width 8-Stop Zig-Zag Route Timeline */}
        <Reveal className="mb-10">
          <div className="kfp-scroll-x overflow-x-auto snap-x snap-proximity pb-4">
            <div
              ref={trackRef}
              className="relative min-w-[960px] h-[186px] grid grid-cols-8 items-stretch px-4"
            >
              {linePath && (
                <svg
                  aria-hidden="true"
                  width={svgSize.w}
                  height={svgSize.h}
                  className="pointer-events-none absolute top-0 left-0 z-0"
                  style={{ overflow: 'visible' }}
                >
                  <path
                    d={linePath}
                    fill="none"
                    stroke="rgba(245, 237, 216, 0.18)"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                  />
                  <path
                    ref={pathRef}
                    d={linePath}
                    fill="none"
                    stroke="var(--acc)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      strokeDasharray: pathLength,
                      strokeDashoffset: dashOffset,
                      transition:
                        'stroke-dashoffset 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </svg>
              )}

              {JOURNEY_STOPS.map((item, idx) => {
                const isUp = idx % 2 === 0;
                const isActive = idx === activeIdx;
                const isReached = idx <= activeIdx;

                return (
                  <div
                    key={item.num}
                    className={`relative z-10 flex flex-col items-center justify-center ${
                      isUp ? '-translate-y-7' : 'translate-y-7'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="flex flex-col items-center gap-2.5 group cursor-pointer focus-visible:outline-offset-4"
                    >
                      {isUp && (
                        <div className="text-center mb-1">
                          <span
                            className="block font-mono-tab text-[10px] font-bold tracking-[0.16em]"
                            style={{
                              color: isActive ? 'var(--acc)' : 'var(--faint)',
                            }}
                          >
                            {item.num}
                          </span>
                          <span
                            className="block text-[11px] font-bold leading-tight whitespace-nowrap mt-0.5 transition-colors"
                            style={{
                              color: isActive ? 'var(--cream)' : 'var(--muted)',
                            }}
                          >
                            {item.shortLabel}
                          </span>
                        </div>
                      )}

                      <span
                        ref={(el) => {
                          dotRefs.current[idx] = el;
                        }}
                        className="route-stop__dot relative z-[3] w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-125"
                        style={{
                          backgroundColor: isActive
                            ? 'var(--acc)'
                            : isReached
                              ? '#241914'
                              : '#0e0d0c',
                          border: isActive
                            ? '4px solid var(--acc-soft-strong)'
                            : isReached
                              ? '2.5px solid var(--acc)'
                              : '2px solid rgba(245, 237, 216, 0.28)',
                          transform: isActive ? 'scale(1.22)' : 'scale(1)',
                          boxShadow: isActive ? '0 0 0 5px var(--acc-soft)' : 'none',
                        }}
                      >
                        {isActive && (
                          <>
                            <span className="route-stop__halo" aria-hidden="true" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#121110]" />
                          </>
                        )}
                      </span>

                      {!isUp && (
                        <div className="text-center mt-1">
                          <span
                            className="block font-mono-tab text-[10px] font-bold tracking-[0.16em]"
                            style={{
                              color: isActive ? 'var(--acc)' : 'var(--faint)',
                            }}
                          >
                            {item.num}
                          </span>
                          <span
                            className="block text-[11px] font-bold leading-tight whitespace-nowrap mt-0.5 transition-colors"
                            style={{
                              color: isActive ? 'var(--cream)' : 'var(--muted)',
                            }}
                          >
                            {item.shortLabel}
                          </span>
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Rounded #1b1a18 Detail Card */}
        <Reveal delay={80}>
          <div
            onMouseEnter={() => setIsHoveringCard(true)}
            onMouseLeave={() => setIsHoveringCard(false)}
            className="kfp-card relative rounded-[16px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-7 relative p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="kfp-ghost absolute top-3 right-6 text-[clamp(5rem,9vw,8.5rem)]"
              >
                {stop.num}
              </div>

              <div key={stop.num} className="relative z-10 panel-swap">
                <div
                  className="inline-flex items-center px-3 py-1 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase mb-5"
                  style={{
                    backgroundColor: 'var(--acc-soft)',
                    color: 'var(--acc)',
                  }}
                >
                  {stop.badge}
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-black tracking-tight text-[var(--cream)] leading-tight mb-4 max-w-[18ch]">
                  {stop.title}
                </h3>

                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-[56ch] mb-8">
                  {stop.description}
                </p>

                {/* 4-Cell #0e0d0c Metric Boxes */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                  {stop.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="kfp-card-well rounded-xl px-4 py-3.5"
                    >
                      <div className="font-mono-tab text-[9px] font-semibold tracking-[0.16em] uppercase text-[var(--faint)] mb-1">
                        {m.label}
                      </div>
                      <div className="text-xs sm:text-[13px] font-bold text-[var(--cream)]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA + Arrows */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onEnquireMusic(`Music Video — ${stop.title}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--acc)',
                    color: 'var(--ink)',
                  }}
                >
                  {stop.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="inline-flex items-center gap-[10px] shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous stop"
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
                    aria-label="Next stop"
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
            </div>

            {/* Right Widescreen Visual with Thin --acc Completion Bar */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
              <MediaSlot
                src={stop.image}
                alt={stop.title}
                slotCode={stop.slotCode}
                filter={stop.filter}
                className="w-full h-full lg:absolute lg:inset-0"
                fallbackTitle={stop.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/88 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-[#f5edd8]">
                <div className="flex items-center justify-between font-mono-tab text-[10px] tracking-[0.18em] uppercase mb-2 text-[#cfc7b4]">
                  <span>Stop {stop.num} of 08</span>
                  <span>{Math.round(progressRatio * 100)}%</span>
                </div>
                <div
                  className="h-1 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'rgba(245, 237, 216, 0.20)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${progressRatio * 100}%`,
                      backgroundColor: 'var(--acc)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
