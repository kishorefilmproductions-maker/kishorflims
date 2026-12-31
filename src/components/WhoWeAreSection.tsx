import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import {
  MEDIA_ASSETS,
  LEADERSHIP_PILLARS,
  STUDIO_CHAPTERS,
} from '../data/kfpData';
import { CountUpValue, MediaSlot, Reveal } from './KfPrimitives';

interface WhoWeAreSectionProps {
  onOpenProfile: () => void;
}

export function WhoWeAreSection({ onOpenProfile }: WhoWeAreSectionProps) {
  const [chapterIdx, setChapterIdx] = useState(2);
  const [autoPlay, setAutoPlay] = useState(false);
  const [activePillarId, setActivePillarId] = useState(LEADERSHIP_PILLARS[0].id);

  const chapter = STUDIO_CHAPTERS[chapterIdx];
  const pillar =
    LEADERSHIP_PILLARS.find((p) => p.id === activePillarId) ??
    LEADERSHIP_PILLARS[0];

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % STUDIO_CHAPTERS.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--well)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="kfp-edge">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                style={{ color: 'var(--acc)' }}
              >
                04
              </span>
              <span
                className="w-8 h-px"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                The Studio · Established Dec 2017
              </span>
            </div>
            <h2>
              <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                Who We
              </span>
              <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                Are<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
                  Auto-Play
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Auto-Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--cream)] transition-colors hover:bg-[var(--surface-2)] cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--surface)',
                boxShadow: 'inset 0 0 0 1px var(--line-2)',
              }}
            >
              Company Profile
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>

        {/* 5-Chapter Horizontal Year Ruler */}
        <Reveal className="mb-8">
          <div className="kfp-scroll-x overflow-x-auto snap-x snap-proximity pb-2">
            <div className="kfp-card grid grid-cols-5 min-w-[680px] rounded-2xl p-1.5 gap-1.5">
              {STUDIO_CHAPTERS.map((ch, idx) => {
                const active = idx === chapterIdx;
                return (
                  <button
                    key={ch.year}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className="px-4 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer"
                    style={
                      active
                        ? { backgroundColor: 'var(--acc)', color: 'var(--ink)' }
                        : { backgroundColor: 'transparent', color: 'var(--cream)' }
                    }
                  >
                    <span className="block font-mono-tab text-sm sm:text-base font-black tracking-tight">
                      {ch.year}
                    </span>
                    <span
                      className="block text-[11px] font-semibold mt-0.5 whitespace-nowrap"
                      style={{
                        color: active ? 'rgba(18,17,16,0.78)' : 'var(--faint)',
                      }}
                    >
                      {ch.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 3-Column #1b1a18 Rounded Card */}
        <Reveal delay={80}>
          <div className="kfp-card relative rounded-[16px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT: Chapter Story + 3 Count-Up Stats with --acc Bottom Underlines */}
            <div className="lg:col-span-5 relative p-7 sm:p-10 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="kfp-ghost absolute top-3 right-5 text-[clamp(3.8rem,6.5vw,6rem)]"
              >
                {chapter.year}
              </div>

              <div key={chapter.year} className="relative z-10 panel-swap">
                <div
                  className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-3"
                  style={{ color: 'var(--acc)' }}
                >
                  {chapter.kicker}
                </div>
                <h3 className="text-2xl sm:text-[1.85rem] font-black tracking-tight text-[var(--cream)] leading-tight mb-4 max-w-[18ch]">
                  {chapter.heading}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--muted)] mb-8">
                  {chapter.body}
                </p>
              </div>

              {/* 3 Animated Ease-Out Count-Up Stats with --acc Bottom Underlines */}
              <div
                className="relative z-10 grid grid-cols-3 gap-4 pt-6"
                style={{ borderTop: '1px solid var(--line)' }}
              >
                <div
                  className="pb-2.5"
                  style={{ borderBottom: '2px solid var(--acc)' }}
                >
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--cream)]">
                    <CountUpValue target={200} suffix="+" />
                  </div>
                  <div className="font-mono-tab text-[10px] uppercase tracking-[0.12em] text-[var(--faint)] font-bold mt-1">
                    Commercials
                  </div>
                </div>
                <div
                  className="pb-2.5"
                  style={{ borderBottom: '2px solid var(--acc)' }}
                >
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--cream)]">
                    <CountUpValue target={55} suffix="+" />
                  </div>
                  <div className="font-mono-tab text-[10px] uppercase tracking-[0.12em] text-[var(--faint)] font-bold mt-1">
                    Music Videos
                  </div>
                </div>
                <div
                  className="pb-2.5"
                  style={{ borderBottom: '2px solid var(--acc)' }}
                >
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--cream)]">
                    <CountUpValue target={2017} startFrom={2000} />
                  </div>
                  <div className="font-mono-tab text-[10px] uppercase tracking-[0.12em] text-[var(--faint)] font-bold mt-1">
                    Founded
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER: Studio Interior Placeholder (no fake portraits) */}
            <div
              className="lg:col-span-3 relative flex flex-col border-y lg:border-y-0 lg:border-x"
              style={{ borderColor: 'var(--line)' }}
            >
              <div className="relative flex-1 min-h-[280px] lg:min-h-full">
                <MediaSlot
                  src={MEDIA_ASSETS.founderPortrait}
                  alt="Minimalist film production studio interior with director chairs and lens"
                  slotCode="PORTRAIT · 4:5"
                  filter="sepia(0.24) contrast(1.08) brightness(0.76) saturate(0.72)"
                  className="w-full h-full lg:absolute lg:inset-0"
                  fallbackTitle="Karishma Kishore & Akshat Joshi"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/92 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 text-[#f5edd8]">
                  <div
                    className="font-mono-tab text-[9px] font-bold tracking-[0.2em] uppercase mb-1"
                    style={{ color: 'var(--acc)' }}
                  >
                    Studio Representation
                  </div>
                  <div className="text-[11px] leading-snug text-[#cfc7b4]">
                    Approved portraits of Karishma Kishore &amp; Akshat Joshi pending upload.
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Interactive Leadership & Pillars List */}
            <div
              className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between gap-6"
              style={{ backgroundColor: 'var(--well)' }}
            >
              <div>
                <div className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--faint)] mb-4">
                  Leadership &amp; Pillars
                </div>
                <div className="flex flex-col gap-1.5">
                  {LEADERSHIP_PILLARS.map((item) => {
                    const active = item.id === activePillarId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePillarId(item.id)}
                        className="w-full text-left px-4 py-2.5 rounded-xl flex items-center justify-between text-sm font-semibold transition-all cursor-pointer"
                        style={
                          active
                            ? { backgroundColor: 'var(--acc)', color: 'var(--ink)' }
                            : {
                                color: 'var(--cream)',
                                backgroundColor: 'transparent',
                              }
                        }
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            active ? 'opacity-100 translate-x-0.5' : 'opacity-35'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                key={pillar.id}
                className="kfp-card rounded-xl p-5 panel-swap"
              >
                <div className="text-sm font-black text-[var(--cream)]">
                  {pillar.label}
                </div>
                <div
                  className="font-mono-tab text-[10px] font-bold tracking-[0.12em] uppercase mt-1 mb-2.5"
                  style={{ color: 'var(--acc)' }}
                >
                  {pillar.role}
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--muted)]">
                  {pillar.summary}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
