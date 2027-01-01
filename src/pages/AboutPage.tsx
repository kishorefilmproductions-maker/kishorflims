import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/kfpData';
import { FooterSection } from '../components/FooterSection';
import { MediaSlot, Reveal } from '../components/KfPrimitives';

interface AboutPageProps {
  onNavigateRoute: (next: 'home' | 'films-production' | 'about' | 'contact') => void;
  onOpenEnquiry: (preselect?: string) => void;
  onOpenProfile: () => void;
  onToast: (msg: string) => void;
}

/* =========================================================
   Section 01 Data · 4 Mixing-Desk Pillars
   ========================================================= */
const PILLAR_CHANNELS = [
  {
    code: 'CH 01',
    title: 'LEGACY',
    quote:
      "A daughter's tribute to her father — carrying his name forward through cinema.",
    bg: MEDIA_ASSETS.journeyImg01,
  },
  {
    code: 'CH 02',
    title: 'MISSION',
    quote:
      'Compelling ideas turned into visual experiences uniting artistry with commercial relevance.',
    bg: MEDIA_ASSETS.journeyImg03,
  },
  {
    code: 'CH 03',
    title: 'VISION',
    quote:
      'A globally recognised house crafting Indian stories that transcend borders.',
    bg: MEDIA_ASSETS.journeyImg02,
  },
  {
    code: 'CH 04',
    title: 'PHILOSOPHY',
    quote:
      'Cinema is emotion, culture, expression, and legacy in every frame.',
    bg: MEDIA_ASSETS.journeyImg07,
  },
];

/* =========================================================
   Section 02 Data · 5 Alternating Chapters
   ========================================================= */
const STORY_CHAPTERS = [
  {
    year: '2009',
    badge: 'ORIGIN',
    title: 'Roots in Performance & Craft',
    body: 'Akshat Joshi begins in modelling and acting (Kanpur; roots in Kumaon, Uttarakhand), building first-hand fluency in camera work and on-set storytelling.',
    image: MEDIA_ASSETS.founderPortrait,
    stats: [
      { label: 'Focus', value: 'Acting & Set Craft' },
      { label: 'Roots', value: 'Kanpur · Kumaon' },
    ],
  },
  {
    year: '2016',
    badge: 'DEBUT',
    title: 'Business Vision Meets Cinema',
    body: 'Karishma Kishore (MBA, Amity University) enters the Indian film industry in December 2016, pairing disciplined management with bold creative ambition.',
    image: MEDIA_ASSETS.journeyImg04,
    stats: [
      { label: 'Education', value: 'MBA · Amity' },
      { label: 'Debut', value: 'Dec 2016' },
    ],
  },
  {
    year: '2017',
    badge: 'FOUNDED',
    title: 'Kishore Film Productions Launches',
    body: 'Established in December 2017 in Mumbai as a heartfelt tribute to her father — built on emotional authenticity and dependable line production.',
    image: MEDIA_ASSETS.journeyImg07,
    stats: [
      { label: 'Founded', value: 'Dec 2017' },
      { label: 'Base', value: 'Mumbai, India' },
    ],
  },
  {
    year: '2022–23',
    badge: 'HONOURS',
    title: 'National Industry Acclaim',
    body: 'Consecutive Dadasaheb Phalke Awards (Best Producer & Production House), Indian Excellence 2023 & Mid-Day recognition for disciplined creative delivery.',
    image: MEDIA_ASSETS.journeyImg03,
    stats: [
      { label: 'Phalke', value: '2022 & 2023' },
      { label: 'Honours', value: 'Excellence · Mid-Day' },
    ],
  },
  {
    year: '2025–26',
    badge: 'GROWTH',
    title: 'Feature Cinema & Global Slate',
    body: 'LOT Best Production Company 2025, 200+ ad shoots, 55+ music videos, and flagship Kashmir feature film FIRDOUS — The Whispers of Valley.',
    image: MEDIA_ASSETS.heroCover,
    stats: [
      { label: 'Commercials', value: '200+ Shoots' },
      { label: 'Music Videos', value: '55+ Releases' },
    ],
  },
].map((c) => ({
  ...c,
  image: c.image || MEDIA_ASSETS.founderPortrait,
}));

/* =========================================================
   Section 03 Data · 35mm Sprocket Leadership Selector
   (Silent matte frames — zero fake human faces!)
   ========================================================= */
const LEADERSHIP_FRAMES = [
  {
    code: '01A',
    since: '2017',
    thinName: 'Karishma',
    boldName: 'Kishore',
    role: 'Founder & Producer',
    bio: 'Armed with an MBA from Amity University, Karishma entered the Indian film industry in December 2016 and founded Kishore Film Productions in December 2017 as a tribute to her father.',
    highlight:
      'Honoured with Dadasaheb Phalke Awards (2022 & 2023) and Mid-Day Youngest Producer recognition.',
    creditLabel: 'EDUCATION & BASE',
    creditValue: 'MBA, Amity University · Mumbai, India',
    image: '',
  },
  {
    code: '02A',
    since: '2017',
    thinName: 'Akshat',
    boldName: 'Joshi',
    role: 'Co-Founder & Co-Producer',
    bio: 'Originally from Kanpur with roots in Kumaon, Uttarakhand, Akshat began in modelling and acting in 2009 — bringing performer intuition and hands-on set execution to every project.',
    highlight:
      'Guides visual discipline, talent coordination, and seamless on-ground production across formats.',
    creditLabel: 'HERITAGE & START',
    creditValue: 'Kanpur · Kumaon · Industry Since 2009',
    image: '',
  },
  {
    code: '03A',
    since: '2017',
    thinName: 'Five Plus',
    boldName: 'Formats',
    role: 'Film · TV · OTT · Music · Ads',
    bio: 'One agile independent studio spanning theatrical feature films, mythological television, streaming originals, music videos, and high-precision brand campaigns.',
    highlight:
      '200+ commercial shoots and 55+ music videos delivered end-to-end across India.',
    creditLabel: 'FLAGSHIP SLATE',
    creditValue: 'FIRDOUS · Zee Music · OTT Originals',
    image: '',
  },
  {
    code: '04A',
    since: '2017',
    thinName: 'Mumbai',
    boldName: 'Roots',
    role: 'Est. Dec 2017 · Independent',
    bio: 'Operating independently out of Mumbai with pan-India shooting capability — from soundstages and broadcast sets to Kashmir valley feature locations.',
    highlight:
      'Honouring Legacy. Creating Cinema. Inspiring Generations.',
    creditLabel: 'PRODUCTION REACH',
    creditValue: 'Mumbai · Kashmir · Pan-India Units',
    image: '',
  },
];

/* =========================================================
   Section 04 Data · Scrubbable Year Ruler (2017-2026)
   ========================================================= */
const RULER_YEARS = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const MAJOR_TICKS = new Set([2017, 2019, 2021, 2023, 2025, 2026]);

const YEAR_MILESTONES: Record<
  number,
  { tag: string; title: string; summary: string; ads: number; music: number; honours: number }
> = {
  2017: {
    tag: 'YEAR 01 · LAUNCH',
    title: 'Doors Open in Mumbai',
    summary: 'Founded in December 2017 as a tribute to Karishma’s father.',
    ads: 8,
    music: 2,
    honours: 0,
  },
  2018: {
    tag: 'YEAR 02 · MOMENTUM',
    title: 'Early Music & Brand Roster',
    summary: 'Building core crew workflows across commercials and debut singles.',
    ads: 26,
    music: 7,
    honours: 0,
  },
  2019: {
    tag: 'YEAR 03 · SCALE',
    title: 'Multi-Format Production Unit',
    summary: 'Expanding into television fiction and pan-India commercial shoots.',
    ads: 52,
    music: 14,
    honours: 0,
  },
  2020: {
    tag: 'YEAR 04 · RESILIENCE',
    title: 'Agile Digital & Label Releases',
    summary: 'Pivoting swiftly to high-impact music videos and digital brand films.',
    ads: 76,
    music: 21,
    honours: 0,
  },
  2021: {
    tag: 'YEAR 05 · BREAKOUT',
    title: 'Streaming & Label Momentum',
    summary: 'Deepening music label partnerships and national brand campaigns.',
    ads: 104,
    music: 30,
    honours: 0,
  },
  2022: {
    tag: 'YEAR 06 · FIRST PHALKE',
    title: 'Dadasaheb Phalke Award',
    summary: 'Recognised for Best Producer & Best Production House in 2022.',
    ads: 132,
    music: 38,
    honours: 2,
  },
  2023: {
    tag: 'YEAR 07 · ACCLAIM',
    title: 'Back-to-Back National Honours',
    summary: 'Second Dadasaheb Phalke year, Indian Excellence 2023 & Mid-Day.',
    ads: 158,
    music: 45,
    honours: 4,
  },
  2024: {
    tag: 'YEAR 08 · CINEMA',
    title: 'FIRDOUS Enters Focus',
    summary: 'Scaling theatrical storytelling across Kashmir locations and OTT.',
    ads: 178,
    music: 50,
    honours: 4,
  },
  2025: {
    tag: 'YEAR 09 · LOT AWARD',
    title: 'Best Production Company 2025',
    summary: 'LOT Award recognition alongside 1.1M+ views on Pyaar Di Drift.',
    ads: 192,
    music: 53,
    honours: 5,
  },
  2026: {
    tag: 'TODAY · 2026',
    title: 'Independent Studio at Full Stride',
    summary: '200+ ad shoots, 55+ music videos, 5 honours, and feature slate ahead.',
    ads: 200,
    music: 55,
    honours: 5,
  },
};

/* =========================================================
   Section 05 Data · Jagged-Edge Pinboard Honours
   ========================================================= */
const HONOURS_CARDS = [
  {
    year: '2022 & 2023',
    title: 'Dadasaheb Phalke Award',
    sub: 'Best Producer · 2022 & 2023',
    rot: '-3deg',
    offsetY: '26px',
  },
  {
    year: '2022 & 2023',
    title: 'Dadasaheb Phalke Award',
    sub: 'Best Production House · 2022 & 2023',
    rot: '2deg',
    offsetY: '-12px',
  },
  {
    year: '2025',
    title: 'LOT Award 2025',
    sub: 'Best Production Company · 2025',
    rot: '-1deg',
    offsetY: '-34px',
  },
  {
    year: '2023',
    title: 'Indian Excellence Award',
    sub: '2023 Recognition',
    rot: '3deg',
    offsetY: '16px',
  },
  {
    year: 'HONOUR',
    title: 'Mid-Day Award',
    sub: 'Best Production House · Youngest Producer',
    rot: '-2.5deg',
    offsetY: '-6px',
  },
];

/* =========================================================
   Section 06 Data · 3-Door Accordion
   ========================================================= */
const CONNECT_DOORS = [
  {
    num: '01 / 03',
    title: 'PRODUCTION',
    scope: 'Feature Films, Television, Mythological, OTT & Music Videos',
    subject: 'Production Enquiry',
  },
  {
    num: '02 / 03',
    title: 'BRANDS & ADS',
    scope: '200+ Commercial Shoots, Brand Films, Corporate & Digital',
    subject: 'Brand Collaboration',
  },
  {
    num: '03 / 03',
    title: 'PARTNERSHIPS',
    scope: 'Investors, Studios, Distributors, Artists & Talent',
    subject: 'Business Partnership',
  },
];

export function AboutPage({
  onNavigateRoute,
  onOpenEnquiry,
  onOpenProfile,
  onToast,
}: AboutPageProps) {
  // Section 01 · Mixing Desk State
  const [activeChannel, setActiveChannel] = useState(0);
  const [channelPaused, setChannelPaused] = useState(false);

  // Section 02 · Scroll-linked Timeline State
  const tlRef = useRef<HTMLDivElement>(null);
  const [tlProgress, setTlProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  // Section 03 · Filmstrip Portrait Selector
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);

  // Section 04 · Scrubbable Year Ruler (0..9 -> 2017..2026)
  const rulerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [rulerRatio, setRulerRatio] = useState(1); // Start at 2026 showcasing full stats

  // Section 05 · Pinboard Diagonal Connecting Threads + Watermark Parallax
  const pinboardRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [pinLines, setPinLines] = useState<{ x1: number; y1: number; x2: number; y2: number }[]>([]);
  const [pinParallax, setPinParallax] = useState({ x: 0, y: 0 });

  // Section 06 · 3-Door Accordion
  const [activeDoor, setActiveDoor] = useState(0);

  // Section 01 auto-cycle
  useEffect(() => {
    if (channelPaused) return;
    const id = window.setInterval(() => {
      setActiveChannel((prev) => (prev + 1) % PILLAR_CHANNELS.length);
    }, 4400);
    return () => window.clearInterval(id);
  }, [channelPaused]);

  // Section 02 scroll-linked timeline fill
  useEffect(() => {
    const update = () => {
      const el = tlRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.62;
      const raw = (triggerY - rect.top) / Math.max(1, rect.height);
      const clamped = Math.max(0, Math.min(1, raw));
      setTlProgress(clamped);
      const idx = Math.min(
        STORY_CHAPTERS.length - 1,
        Math.floor(clamped * STORY_CHAPTERS.length)
      );
      setActiveChapter(idx);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Section 04 scrub helpers
  const updateRulerFromClientX = useCallback((clientX: number) => {
    const el = rulerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setRulerRatio(ratio);
  }, []);

  const handleRulerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    updateRulerFromClientX(e.clientX);
  };

  const handleRulerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateRulerFromClientX(e.clientX);
  };

  const handleRulerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const activeYearFloat = 2017 + rulerRatio * 9;
  const activeYear = Math.round(activeYearFloat);
  const milestone = YEAR_MILESTONES[activeYear] ?? YEAR_MILESTONES[2026];
  const interpAds = Math.round(milestone.ads);
  const interpMusic = Math.round(milestone.music);
  const interpHonours = milestone.honours;
  const interpYears = Math.max(1, activeYear - 2017);

  // Section 05 diagonal pinboard SVG thread lines
  const recomputePinLines = useCallback(() => {
    const board = pinboardRef.current;
    if (!board) return;
    const bRect = board.getBoundingClientRect();
    const pts: { x: number; y: number }[] = [];
    pinRefs.current.forEach((dot) => {
      if (!dot) return;
      const r = dot.getBoundingClientRect();
      pts.push({
        x: r.left - bRect.left + r.width / 2,
        y: r.top - bRect.top + r.height / 2,
      });
    });
    const next: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      next.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[i + 1].x, y2: pts[i + 1].y });
    }
    setPinLines(next);
  }, []);

  useLayoutEffect(() => {
    recomputePinLines();
    const board = pinboardRef.current;
    if (!board) return;
    const ro = new ResizeObserver(() => recomputePinLines());
    ro.observe(board);
    window.addEventListener('resize', recomputePinLines);
    const t = window.setTimeout(recomputePinLines, 160);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputePinLines);
      window.clearTimeout(t);
    };
  }, [recomputePinLines]);

  const activeFrame = LEADERSHIP_FRAMES[activeFrameIdx];

  return (
    <main className="ab-page">
      {/* =========================================
          PAGE HEADER (.ab-pagehead)
          ========================================= */}
      <section id="about-top" className="ab-pagehead">
        <div aria-hidden="true" className="ab-pagehead__watermark">
          ABOUT
        </div>

        <div className="kfp-edge w-full relative z-10 flex flex-col justify-between flex-1">
          <div className="ab-breadcrumb">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="hover:text-[var(--acc)] transition-colors cursor-pointer"
            >
              HOME
            </button>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--acc)' }}>ABOUT</span>
          </div>

          <div className="ab-pagehead__row">
            <div className="ab-pagehead__title-wrap">
              <span aria-hidden="true" className="ab-pagehead__rule" />
              <h1>
                <span className="ab-pagehead__thin">The story</span>
                <span className="ab-pagehead__black">So far.</span>
              </h1>
            </div>

            <div className="ab-pagehead__aside">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Studio Enquiry')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.16em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: 'var(--ink)',
                }}
              >
                ENQUIRE
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                Independent Mumbai-based production house founded in December
                2017 by Karishma Kishore &amp; Akshat Joshi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 01 · #pillars — 4-Column Mixing-Desk Flex Strip
          ========================================= */}
      <section id="pillars" className="ab-section">
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="kfp-section-eyebrow">01 — WHO WE ARE</div>
              <p className="ab-lead mt-4">
                <strong>Four pillars</strong>, <strong>one legacy</strong>,{' '}
                <strong>lasting cinema</strong>.
              </p>
            </div>
            <span className="font-mono-tab text-[11px] font-semibold tracking-[0.25em] uppercase text-[var(--faint)] shrink-0">
              HOVER A CHANNEL TO SOLO
            </span>
          </Reveal>

          <Reveal delay={80}>
            <div
              className="ab-mixer"
              onMouseLeave={() => setChannelPaused(false)}
            >
              {PILLAR_CHANNELS.map((ch, idx) => {
                const isSolo = idx === activeChannel;
                return (
                  <button
                    key={ch.code}
                    type="button"
                    aria-pressed={isSolo}
                    onMouseEnter={() => {
                      setChannelPaused(true);
                      setActiveChannel(idx);
                    }}
                    onFocus={() => {
                      setChannelPaused(true);
                      setActiveChannel(idx);
                    }}
                    onClick={() => {
                      setChannelPaused(true);
                      setActiveChannel(idx);
                    }}
                    className={`ab-channel ${isSolo ? 'is-solo' : ''}`}
                  >
                    {ch.bg && (
                      <div
                        aria-hidden="true"
                        className="ab-channel__bg"
                        style={{ backgroundImage: `url(${ch.bg})` }}
                      />
                    )}
                    <div aria-hidden="true" className="ab-channel__scrim" />

                    <div className="ab-channel__top">
                      <span className="ab-channel__num">{ch.code}</span>
                      <span className="ab-channel__solo-badge">
                        <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                          {[0, 120, 240, 80, 180].map((d, i) => (
                            <span
                              key={i}
                              className="w-[2px] rounded-full bg-[#121110] kfp-eq-bar"
                              style={{
                                height: i % 2 === 0 ? '100%' : '62%',
                                animationDelay: `${d}ms`,
                              }}
                            />
                          ))}
                        </span>
                        SOLO
                      </span>
                    </div>

                    <span aria-hidden="true" className="ab-channel__vert">
                      {ch.title}
                    </span>

                    <div className="ab-channel__body">
                      <div className="ab-channel__title">{ch.title}</div>
                      <p className="ab-channel__quote">{ch.quote}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 4 Horizontal 3px Progress Segments */}
            <div className="ab-mixer-progress">
              {PILLAR_CHANNELS.map((ch, idx) => (
                <button
                  key={ch.code}
                  type="button"
                  aria-label={`Solo ${ch.title}`}
                  onClick={() => {
                    setChannelPaused(true);
                    setActiveChannel(idx);
                  }}
                  className="ab-mixer-seg"
                >
                  <span
                    className="ab-mixer-seg__fill"
                    style={{ width: idx === activeChannel ? '100%' : '0%' }}
                  />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 02 · #story — Scroll-Linked Vertical Timeline
          ========================================= */}
      <section id="story" className="ab-section ab-section--well">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">02 — THE STORY</div>
            <h2 className="kfp-h-stack">
              <span className="ab-tl-h2-thin">Founded in 2017,</span>
              <span className="ab-tl-h2-black">five chapters.</span>
            </h2>
          </Reveal>

          <div ref={tlRef} className="ab-tl">
            {/* Center Vertical Spine + Scroll Progress Fill */}
            <div aria-hidden="true" className="ab-tl__spine">
              <div
                className="ab-tl__fill"
                style={{ height: `${Math.round(tlProgress * 100)}%` }}
              />
            </div>

            {STORY_CHAPTERS.map((ch, idx) => {
              const isLeft = idx % 2 === 0;
              const isPast = idx < activeChapter;
              const isOn = idx === activeChapter;

              const cardEl = (
                <div className={`ab-tl-card ${isOn ? 'is-on' : ''}`}>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase"
                      style={{
                        backgroundColor: isOn ? 'var(--acc)' : 'var(--acc-soft)',
                        color: isOn ? 'var(--ink)' : 'var(--acc)',
                      }}
                    >
                      {ch.badge}
                    </span>
                    <span className="font-mono-tab text-[10px] tracking-[0.2em] text-[var(--faint)]">
                      0{idx + 1} / 05
                    </span>
                  </div>
                  <div className="ab-tl-year">{ch.year}</div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[var(--cream)] mt-3 mb-2.5">
                    {ch.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    {ch.body}
                  </p>
                </div>
              );

              const visualEl = (
                <div className="ab-tl-visual">
                  <div className="aspect-[16/10] w-full">
                    <MediaSlot
                      src={ch.image}
                      alt={ch.title}
                      filter="sepia(0.18) contrast(1.06) brightness(0.84)"
                      className="w-full h-full"
                    />
                  </div>
                  <div
                    className="grid grid-cols-2 gap-3 p-4"
                    style={{ borderTop: '1px solid var(--line)' }}
                  >
                    {ch.stats.map((s) => (
                      <div key={s.label}>
                        <div className="font-mono-tab text-[9.5px] uppercase tracking-[0.16em] text-[var(--faint)]">
                          {s.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[var(--cream)] mt-0.5">
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );

              return (
                <div key={ch.year} className="ab-tl-row">
                  <div className={isLeft ? 'ab-tl-row__card' : 'ab-tl-row__visual'}>
                    {isLeft ? cardEl : visualEl}
                  </div>
                  <div className="ab-tl-node-cell" aria-hidden="true">
                    <span
                      className={`ab-tl-node ${isOn ? 'is-on' : isPast ? 'is-past' : ''}`}
                    />
                  </div>
                  <div className={isLeft ? 'ab-tl-row__visual' : 'ab-tl-row__card'}>
                    {isLeft ? visualEl : cardEl}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 03 · #leadership — 35mm Sprocket Portrait Selector
          ========================================= */}
      <section id="leadership" className="ab-section">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">03 — LEADERSHIP</div>
            <h2 className="kfp-h-stack">
              <span className="block kfp-h-thin">Who leads</span>
              <span className="block kfp-h-black">the vision.</span>
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="ab-strip">
              <div className="ab-strip__sprockets" aria-hidden="true" />
              <div className="ab-strip__grid">
                {LEADERSHIP_FRAMES.map((frame, idx) => {
                  const active = idx === activeFrameIdx;
                  return (
                    <button
                      key={frame.code}
                      type="button"
                      aria-pressed={active}
                      onMouseEnter={() => setActiveFrameIdx(idx)}
                      onFocus={() => setActiveFrameIdx(idx)}
                      onClick={() => setActiveFrameIdx(idx)}
                      className={`ab-frame ${active ? 'is-active' : ''}`}
                    >
                      <MediaSlot
                        src={frame.image}
                        alt={`${frame.thinName} ${frame.boldName}`}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-t from-[#0e0d0c]/88 via-transparent to-[#0e0d0c]/30">
                        <span
                          className="font-mono-tab text-[10px] font-bold tracking-[0.2em]"
                          style={{ color: active ? 'var(--acc)' : 'var(--faint)' }}
                        >
                          {frame.code}
                        </span>
                        <div>
                          <div className="text-base sm:text-lg font-black leading-tight text-[var(--cream)]">
                            {frame.thinName} {frame.boldName}
                          </div>
                          <div className="font-mono-tab text-[9.5px] tracking-[0.12em] uppercase text-[var(--muted)] mt-1">
                            {frame.role}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="ab-strip__sprockets" aria-hidden="true" />
            </div>

            {/* 2-Column Detail Panel */}
            <div key={activeFrame.code} className="ab-frame-detail panel-swap">
              <div>
                <div className="font-mono-tab text-[11px] font-bold tracking-[0.24em] uppercase text-[var(--acc)] mb-3">
                  FRAME {activeFrame.code} · SINCE {activeFrame.since}
                </div>
                <h3>
                  <span className="ab-frame-detail__thin">{activeFrame.thinName}</span>
                  <span className="ab-frame-detail__black">{activeFrame.boldName}</span>
                </h3>
                <div className="text-sm font-semibold tracking-[0.14em] uppercase text-[var(--muted)] mt-3">
                  {activeFrame.role}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <p className="text-base sm:text-lg leading-relaxed text-[var(--muted)]">
                  {activeFrame.bio}
                </p>
                <div
                  className="pl-5 py-1 text-base sm:text-lg font-semibold text-[var(--cream)] leading-snug"
                  style={{ borderLeft: '2px solid var(--acc)' }}
                >
                  {activeFrame.highlight}
                </div>
                <div
                  className="pt-4 flex flex-col gap-1"
                  style={{ borderTop: '1px solid var(--line)' }}
                >
                  <span className="font-mono-tab text-[10px] tracking-[0.2em] uppercase text-[var(--faint)]">
                    {activeFrame.creditLabel}
                  </span>
                  <span className="text-sm font-bold text-[var(--cream)]">
                    {activeFrame.creditValue}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 04 · #numbers — Scrubbable Year Ruler (2017-2026)
          ========================================= */}
      <section id="numbers" className="ab-section ab-section--well">
        <div className="kfp-edge">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="kfp-section-eyebrow mb-3">04 — IN NUMBERS</div>
              <div className="ab-ruler-year">{activeYear}</div>
            </div>

            <div className="max-w-[420px] pb-3">
              <div className="font-mono-tab text-[11px] font-bold tracking-[0.24em] uppercase text-[var(--acc)] mb-2">
                {milestone.tag}
              </div>
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--cream)] mb-2">
                {milestone.title}
              </div>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                {milestone.summary}
              </p>
            </div>
          </Reveal>

          {/* Interactive Horizontal Year Ruler */}
          <div
            ref={rulerRef}
            role="slider"
            tabIndex={0}
            aria-label="Scrub studio timeline year from 2017 to 2026"
            aria-valuemin={2017}
            aria-valuemax={2026}
            aria-valuenow={activeYear}
            onPointerDown={handleRulerPointerDown}
            onPointerMove={handleRulerPointerMove}
            onPointerUp={handleRulerPointerUp}
            onPointerCancel={handleRulerPointerUp}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                setRulerRatio((r) => Math.min(1, r + 1 / 9));
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setRulerRatio((r) => Math.max(0, r - 1 / 9));
              } else if (e.key === 'Home') {
                e.preventDefault();
                setRulerRatio(0);
              } else if (e.key === 'End') {
                e.preventDefault();
                setRulerRatio(1);
              }
            }}
            className="ab-ruler"
          >
            <div className="ab-ruler__rail">
              <div
                className="ab-ruler__fill"
                style={{ width: `${rulerRatio * 100}%` }}
              />
              {RULER_YEARS.map((yr, idx) => {
                const isMajor = MAJOR_TICKS.has(yr);
                const leftPct = (idx / 9) * 100;
                return (
                  <span
                    key={yr}
                    className={`ab-ruler__tick ${isMajor ? 'is-major' : 'is-minor'}`}
                    style={{ left: `${leftPct}%` }}
                  >
                    {isMajor && (
                      <span
                        className="ab-ruler__tick-label"
                        style={{
                          color: yr === activeYear ? 'var(--acc)' : undefined,
                        }}
                      >
                        {yr}
                      </span>
                    )}
                  </span>
                );
              })}
              <span
                aria-hidden="true"
                className="ab-ruler__needle"
                style={{ left: `${rulerRatio * 100}%` }}
              />
              <span
                aria-hidden="true"
                className="ab-ruler__knob"
                style={{ left: `${rulerRatio * 100}%` }}
              />
            </div>
          </div>

          {/* 4-Column Interpolated Stat Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mt-14 pt-10 border-t border-[var(--line)]">
            <div>
              <div className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--muted)]">
                AD SHOOTS
              </div>
              <div className="ab-stat-num mt-2">
                {interpAds}
                {activeYear === 2026 ? '+' : ''}
              </div>
              <div className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)] mt-2">
                OF 200+ TODAY
              </div>
            </div>

            <div>
              <div className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--muted)]">
                MUSIC VIDEOS
              </div>
              <div className="ab-stat-num mt-2">
                {interpMusic}
                {activeYear === 2026 ? '+' : ''}
              </div>
              <div className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)] mt-2">
                OF 55+ TODAY
              </div>
            </div>

            <div>
              <div className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--muted)]">
                HONOURS
              </div>
              <div className="ab-stat-num mt-2">{interpHonours}</div>
              <div className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)] mt-2">
                OF 5 TODAY
              </div>
            </div>

            <div>
              <div className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--muted)]">
                YEARS
              </div>
              <div className="ab-stat-num mt-2">{interpYears}</div>
              <div className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)] mt-2">
                OF 9 TODAY
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 05 · #honours — Staggered Jagged-Edge Pinboard
          ========================================= */}
      <section id="honours" className="ab-section">
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="kfp-section-eyebrow">05 — RECOGNITION</div>
              <h2 className="kfp-h-stack">
                <span className="block kfp-h-thin">Verified</span>
                <span className="block kfp-h-black">honours.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.16em] uppercase text-[var(--cream)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer self-start md:self-auto"
              style={{ border: '1px solid var(--line-3)' }}
            >
              COMPANY PROFILE
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </Reveal>

          <div
            ref={pinboardRef}
            className="ab-pinboard"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - r.left) / r.width - 0.5) * 28;
              const y = ((e.clientY - r.top) / r.height - 0.5) * 18;
              setPinParallax({ x, y });
            }}
            onMouseLeave={() => setPinParallax({ x: 0, y: 0 })}
          >
            {/* Full-bleed hollow watermark with subtle parallax */}
            <div
              aria-hidden="true"
              className="ab-pinboard__watermark"
              style={{
                transform: `translate(calc(-50% + ${pinParallax.x.toFixed(1)}px), calc(-50% + ${pinParallax.y.toFixed(1)}px))`,
              }}
            >
              HONOURS
            </div>

            {/* Diagonal 1.5px Accent Thread Lines linking all 5 pins */}
            <svg aria-hidden="true" className="ab-pinboard__svg">
              {pinLines.map((ln, idx) => (
                <line
                  key={idx}
                  x1={ln.x1}
                  y1={ln.y1}
                  x2={ln.x2}
                  y2={ln.y2}
                  stroke="var(--acc)"
                  strokeWidth="1.5"
                  opacity="0.72"
                />
              ))}
            </svg>

            <div className="ab-pinboard__grid">
              {HONOURS_CARDS.map((card, idx) => (
                <div
                  key={`${card.title}-${idx}`}
                  className="ab-pin-wrap"
                  style={
                    {
                      '--py-off': card.offsetY,
                      '--prot': card.rot,
                    } as React.CSSProperties
                  }
                >
                  <span
                    ref={(el) => {
                      pinRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    className="ab-pin-dot"
                  />
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="ab-pin-card"
                  >
                    <div className="ab-pin-card__year">{card.year}</div>
                    <div className="ab-pin-card__title">{card.title}</div>
                    <div className="ab-pin-card__sub">{card.sub}</div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 06 · #connect — 3-Door Horizontal Accordion
          ========================================= */}
      <section id="connect" className="ab-section ab-section--well">
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="kfp-section-eyebrow">06 — GET IN TOUCH</div>
              <h2 className="kfp-h-stack">
                <span className="block kfp-h-thin">Work with</span>
                <span className="block kfp-h-black">our studio.</span>
              </h2>
            </div>

            <span className="font-mono-tab text-[11px] font-semibold tracking-[0.25em] uppercase text-[var(--faint)]">
              PICK A DOOR
            </span>
          </Reveal>

          <Reveal delay={80}>
            <div className="ab-doors">
              {CONNECT_DOORS.map((door, idx) => {
                const open = idx === activeDoor;
                return (
                  <button
                    key={door.num}
                    type="button"
                    aria-expanded={open}
                    onMouseEnter={() => setActiveDoor(idx)}
                    onFocus={() => setActiveDoor(idx)}
                    onClick={() => {
                      if (!open) {
                        setActiveDoor(idx);
                      } else {
                        onOpenEnquiry(door.subject);
                      }
                    }}
                    className={`ab-door ${open ? 'is-open' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="ab-door__num">{door.num}</span>
                      {open && (
                        <span className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase opacity-75">
                          OPEN BRIEF
                        </span>
                      )}
                    </div>

                    <span aria-hidden="true" className="ab-door__vert">
                      {door.title}
                    </span>

                    <div className="ab-door__body flex flex-col gap-6 mt-auto">
                      <div>
                        <div className="ab-door__title">{door.title}</div>
                        <p className="text-sm sm:text-base font-medium mt-3 max-w-[42ch] opacity-85">
                          {door.scope}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-5 border-t border-[#121110]/20">
                        <span className="font-mono-tab text-[11px] font-bold tracking-[0.2em] uppercase">
                          MUMBAI, INDIA
                        </span>
                        <span className="ab-door__cta" aria-hidden="true">
                          <ArrowRight className="w-6 h-6" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <FooterSection
        mode="about"
        onOpenEnquiry={onOpenEnquiry}
        onSwitchRoute={onNavigateRoute}
        onToast={onToast}
      />
    </main>
  );
}
