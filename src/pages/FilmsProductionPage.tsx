import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  Play,
} from 'lucide-react';
import {
  FIRDOUS_FEATURE,
  MEDIA_ASSETS,
  PortfolioTab,
  SpotlightCard,
} from '../data/kfpData';
import { Cinema3DHero } from '../components/Cinema3DHero';
import { FooterSection } from '../components/FooterSection';
import { Reveal } from '../components/KfPrimitives';

interface FilmsProductionPageProps {
  onBackToMusic: () => void;
  onNavigateRoute?: (
    next: 'home' | 'films-production' | 'about' | 'awards-gallery' | 'contact'
  ) => void;
  onWatchTab: (tab: PortfolioTab) => void;
  onOpenProfile: () => void;
  onEnquire: (subject?: string) => void;
  onSelectSpotlight: (card: SpotlightCard) => void;
  onDownloadProfile: () => void;
  onToast: (msg: string) => void;
}

type StripCategory = 'ALL' | 'FILMS & TV' | 'MUSIC' | 'ADS & OTT';

interface StripFrameItem {
  num: string;
  code: string;
  title: string;
  category: Exclude<StripCategory, 'ALL'>;
  meta: string;
  description: string;
  image: string;
  youtubeUrl?: string;
}

const FILMSTRIP_ITEMS: StripFrameItem[] = [
  {
    num: '01',
    code: 'FEATURE',
    title: 'FIRDOUS',
    category: 'FILMS & TV',
    meta: 'Feature Film · Zoya Afroz & Ali Saffudin',
    description:
      'A cinematic feature rooted in Kashmir’s landscapes, exploring family, identity, and resilience.',
    image: MEDIA_ASSETS.heroCover,
  },
  {
    num: '02',
    code: 'MUSIC-01',
    title: 'Pyaar Di Drift',
    category: 'MUSIC',
    meta: '1.1M Views · 3:15 · Official Music Video',
    description:
      'High-energy visual release and flagship music video produced for @kishorefilmproductions.',
    image: MEDIA_ASSETS.musicCoverA1,
    youtubeUrl: 'https://www.youtube.com/watch?v=KOcOk9qzWAQ',
  },
  {
    num: '03',
    code: 'MUSIC-02',
    title: 'Aakhri Hadd',
    category: 'MUSIC',
    meta: '369K Views · 3:15 · Official Music Video',
    description:
      'Moody narrative music video pairing atmospheric cinematography with raw emotional performance.',
    image: MEDIA_ASSETS.musicCoverA2,
    youtubeUrl: 'https://www.youtube.com/watch?v=aPR0cuCN3EM',
  },
  {
    num: '04',
    code: 'MUSIC-03',
    title: 'Tu Meri Heer',
    category: 'MUSIC',
    meta: '187K Views · 5:01 · Official Music Video',
    description:
      'Romantic cinematic story crafted on expansive locations with sweeping anamorphic visuals.',
    image: MEDIA_ASSETS.musicCoverA3,
    youtubeUrl: 'https://www.youtube.com/watch?v=qjpQnoN00GI',
  },
  {
    num: '05',
    code: 'MUSIC-04',
    title: 'Tere Mere Darmiyaan',
    category: 'MUSIC',
    meta: 'Zee Music · Arishfa Khan',
    description:
      'Signature label collaboration delivered with polished production value and nationwide reach.',
    image: MEDIA_ASSETS.journeyImg01,
  },
  {
    num: '06',
    code: 'TV-01',
    title: 'Mythological TV',
    category: 'FILMS & TV',
    meta: 'Heritage Serials · Broadcast Scale',
    description:
      'Culturally rooted mythological and historical television storytelling built with grand staging.',
    image: MEDIA_ASSETS.clapperScenes.mythology,
  },
  {
    num: '07',
    code: 'ADS-01',
    title: 'Commercial Ads',
    category: 'ADS & OTT',
    meta: '200+ Shoots · Brand Films',
    description:
      'End-to-end commercial ad films, digital spots, and corporate visual campaigns out of Mumbai.',
    image: MEDIA_ASSETS.clapperScenes.commercials,
  },
  {
    num: '08',
    code: 'OTT-01',
    title: 'OTT & Digital',
    category: 'ADS & OTT',
    meta: 'Netflix · Prime · Hotstar · ZEE5',
    description:
      'Prestige streaming narratives and digital originals developed for leading OTT ecosystems.',
    image: MEDIA_ASSETS.clapperScenes.ott,
  },
  {
    num: '09',
    code: 'MUSIC-05',
    title: 'Attitude',
    category: 'MUSIC',
    meta: '19K Views · 3:06 · Official Music Video',
    description:
      'Stylish contemporary music video driven by sharp lighting, choreography, and bold framing.',
    image: MEDIA_ASSETS.musicCoverA5,
    youtubeUrl: 'https://www.youtube.com/watch?v=5QHBg73mYNY',
  },
  {
    num: '10',
    code: 'SLATE-26',
    title: 'Upcoming Slate',
    category: 'FILMS & TV',
    meta: 'Next Releases · In Development',
    description:
      'A forward-looking slate spanning feature cinema, web originals, and label music releases.',
    image: MEDIA_ASSETS.clapperScenes.films,
  },
];

interface DeskMonitorItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  formatNote: string;
  image: string;
  youtubeUrl?: string;
}

const DESK_MONITORS: DeskMonitorItem[] = [
  {
    id: 'm1',
    code: '01',
    title: 'Pyaar Di Drift',
    subtitle: '1.1M Views · Official Music Video',
    formatNote: 'Single-take studio & location coverage graded for 4K digital release.',
    image: MEDIA_ASSETS.musicCoverA1,
    youtubeUrl: 'https://www.youtube.com/watch?v=KOcOk9qzWAQ',
  },
  {
    id: 'm2',
    code: '02',
    title: 'Mythological TV',
    subtitle: 'Heritage Broadcast Serials',
    formatNote: 'Multi-camera soundstage direction engineered for episodic television scale.',
    image: MEDIA_ASSETS.clapperScenes.mythology,
  },
  {
    id: 'm3',
    code: '03',
    title: 'Commercial Shoot',
    subtitle: '200+ Ad Films & Brand Campaigns',
    formatNote: 'High-speed commercial unit workflows across Mumbai and pan-India sets.',
    image: MEDIA_ASSETS.clapperScenes.commercials,
  },
  {
    id: 'm4',
    code: '04',
    title: 'Aakhri Hadd',
    subtitle: '369K Views · Official Music Video',
    formatNote: 'Atmospheric narrative cutting with tight sound design and theatrical contrast.',
    image: MEDIA_ASSETS.musicCoverA2,
    youtubeUrl: 'https://www.youtube.com/watch?v=aPR0cuCN3EM',
  },
];

interface PipelineStage {
  num: string;
  label: string;
  flex: number;
  range: string;
  overview: string;
  services: string[];
  image: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    num: '01',
    label: 'CONCEPT',
    flex: 2,
    range: 'STAGE 01 · DEVELOPMENT',
    overview: 'Turning raw ideas into cinema-ready blueprints built for emotional clarity and screen scale.',
    services: ['Script & Story Development', 'Concept Creation & Visualisation'],
    image: MEDIA_ASSETS.clapperScenes.scripting,
  },
  {
    num: '02',
    label: 'PREP',
    flex: 3,
    range: 'STAGE 02 · PRE-PRODUCTION',
    overview: 'Disciplined planning, budgeting, and location logistics locking every shoot day ahead of camera roll.',
    services: [
      'Line Production & Budgeting',
      'Location Scouting & Shoot Scheduling',
      'Equipment & Crew Packaging',
    ],
    image: MEDIA_ASSETS.clapperScenes.locations,
  },
  {
    num: '03',
    label: 'CASTING',
    flex: 2,
    range: 'STAGE 03 · TALENT',
    overview: 'Aligning prominent actors, vocalists, and key performers seamlessly with each story’s tone.',
    services: ['Celebrity & Artist Coordination', 'Talent Management'],
    image: MEDIA_ASSETS.clapperScenes.casting,
  },
  {
    num: '04',
    label: 'SHOOT',
    flex: 6,
    range: 'STAGE 04 · PRINCIPAL PHOTOGRAPHY',
    overview: 'Full-scale execution across theatrical features, broadcast television, OTT originals, commercials, and music videos.',
    services: [
      'Feature Film Production',
      'Television Serials & Fiction',
      'Mythological & Historical Shows',
      'OTT Originals & Web Series',
      '200+ Commercial Ad Films',
      'Music Video Production',
    ],
    image: MEDIA_ASSETS.clapperScenes.television,
  },
  {
    num: '05',
    label: 'POST',
    flex: 2,
    range: 'STAGE 05 · FINISHING',
    overview: 'Precision editing, DI colour grading, and cohesive creative supervision through master delivery.',
    services: ['Creative Direction & Showrunning', 'Post-Production & DI Coordination'],
    image: MEDIA_ASSETS.clapperScenes.editing,
  },
  {
    num: '06',
    label: 'RELEASE',
    flex: 2,
    range: 'STAGE 06 · ROLLOUT',
    overview: 'Strategic promotional campaigns, digital assets, and launch rollouts that carry every frame to audiences.',
    services: ['Promo & Launch Campaigns', 'Digital & Social Video Campaigns'],
    image: MEDIA_ASSETS.clapperScenes.music,
  },
];

const TOTAL_PIPELINE_FLEX = PIPELINE_STAGES.reduce((sum, s) => sum + s.flex, 0);
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@kishorefilmproductions';
const AUTO_CUT_SECONDS = 6;

function formatTimecode(totalSec: number): string {
  const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}:00`;
}

export function FilmsProductionPage({
  onBackToMusic,
  onNavigateRoute,
  onWatchTab,
  onEnquire,
  onToast,
}: FilmsProductionPageProps) {
  // Section 02 · Filmstrip state
  const [stripFilter, setStripFilter] = useState<StripCategory>('ALL');
  const [activeStripIdx, setActiveStripIdx] = useState<number>(0);

  // Section 03 · Broadcast Control Room Console state
  const [programIdx, setProgramIdx] = useState<number>(0);
  const [previewIdx, setPreviewIdx] = useState<number>(1);
  const [cutFlashKey, setCutFlashKey] = useState<number>(0);
  const [tcSec, setTcSec] = useState<number>(12);
  const [countdown, setCountdown] = useState<number>(AUTO_CUT_SECONDS);
  const [vuLevels, setVuLevels] = useState<[number, number]>([58, 46]);

  // Section 04 · Proportional Pipeline Scrubber state
  const [stageIdx, setStageIdx] = useState<number>(3); // Start on SHOOT
  const pipeBarRef = useRef<HTMLDivElement>(null);
  const isDraggingPipeRef = useRef(false);

  // Section 05 · Channel reminder & live counter state
  const [reminded, setReminded] = useState(false);
  const [bellRingKey, setBellRingKey] = useState(0);
  const [subscriberCount, setSubscriberCount] = useState(13754);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSubscriberCount((prev) => prev + 1);
    }, 10000);
    return () => window.clearInterval(id);
  }, []);

  const filterCounts = useMemo(() => {
    const counts: Record<StripCategory, number> = {
      ALL: FILMSTRIP_ITEMS.length,
      'FILMS & TV': 0,
      MUSIC: 0,
      'ADS & OTT': 0,
    };
    FILMSTRIP_ITEMS.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const activeStripItem = FILMSTRIP_ITEMS[activeStripIdx] ?? FILMSTRIP_ITEMS[0];
  const programMonitor = DESK_MONITORS[programIdx] ?? DESK_MONITORS[0];
  const previewMonitor = DESK_MONITORS[previewIdx] ?? DESK_MONITORS[1];
  const activeStage = PIPELINE_STAGES[stageIdx] ?? PIPELINE_STAGES[0];

  // Calculate scrubber float X % for active stage midpoint
  const stageCenterPct = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < PIPELINE_STAGES.length; i++) {
      if (i === stageIdx) {
        return ((acc + PIPELINE_STAGES[i].flex / 2) / TOTAL_PIPELINE_FLEX) * 100;
      }
      acc += PIPELINE_STAGES[i].flex;
    }
    return 0;
  }, [stageIdx]);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openModalForItem = useCallback(
    (payload: {
      code: string;
      kicker: string;
      title: string;
      meta: string;
      description: string;
      image: string;
      youtubeUrl?: string;
    }) => {
      const tab: PortfolioTab = {
        code: payload.code,
        kicker: payload.kicker,
        title: payload.title,
        meta: payload.meta,
        description: payload.description,
        highlights: [],
        image: payload.image,
        slotCode: payload.code,
        filter: 'contrast(1.06) brightness(0.84)',
        youtubeUrl: payload.youtubeUrl,
      };
      onWatchTab(tab);
    },
    [onWatchTab]
  );

  // Trigger a clean Broadcast TAKE cut (no page scrolling!)
  const executeTake = useCallback(
    (targetIdx?: number) => {
      const nextProg = typeof targetIdx === 'number' ? targetIdx : previewIdx;
      setProgramIdx(nextProg);
      setPreviewIdx((nextProg + 1) % DESK_MONITORS.length);
      setCutFlashKey((k) => k + 1);
      setCountdown(AUTO_CUT_SECONDS);
    },
    [previewIdx]
  );

  // Live broadcast timecode + 6s auto-cut (no scrollIntoView!)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTcSec((s) => s + 1);
      setCountdown((c) => {
        if (c <= 1) {
          setProgramIdx((currProg) => {
            const nextProg = (currProg + 1) % DESK_MONITORS.length;
            setPreviewIdx((nextProg + 1) % DESK_MONITORS.length);
            return nextProg;
          });
          setCutFlashKey((k) => k + 1);
          return AUTO_CUT_SECONDS;
        }
        return c - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Gentle live VU meters
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setVuLevels([
        Math.round(34 + Math.random() * 58),
        Math.round(28 + Math.random() * 62),
      ]);
    }, 160);
    return () => window.clearInterval(id);
  }, []);

  // Proportional scrubber pointer math
  const resolveStageFromClientX = useCallback((clientX: number) => {
    const bar = pipeBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
    const targetFlex = ratio * TOTAL_PIPELINE_FLEX;
    let acc = 0;
    for (let i = 0; i < PIPELINE_STAGES.length; i++) {
      acc += PIPELINE_STAGES[i].flex;
      if (targetFlex <= acc) {
        setStageIdx(i);
        return;
      }
    }
    setStageIdx(PIPELINE_STAGES.length - 1);
  }, []);

  const handlePipePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingPipeRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    resolveStageFromClientX(e.clientX);
  };

  const handlePipePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingPipeRef.current) return;
    resolveStageFromClientX(e.clientX);
  };

  const handlePipePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingPipeRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const handlePipeKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setStageIdx((prev) => Math.min(PIPELINE_STAGES.length - 1, prev + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setStageIdx((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setStageIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setStageIdx(PIPELINE_STAGES.length - 1);
    }
  };

  const handleFilterClick = (cat: StripCategory) => {
    setStripFilter(cat);
    if (cat !== 'ALL') {
      const firstMatch = FILMSTRIP_ITEMS.findIndex((i) => i.category === cat);
      if (firstMatch !== -1) setActiveStripIdx(firstMatch);
    }
  };

  const handleToggleRemind = () => {
    setBellRingKey((k) => k + 1);
    setReminded((prev) => {
      const next = !prev;
      onToast(
        next
          ? 'Reminder set for FIRDOUS & upcoming releases.'
          : 'Release reminder removed.'
      );
      return next;
    });
  };

  const openFirdousModal = () => {
    openModalForItem({
      code: FIRDOUS_FEATURE.code,
      kicker: 'FEATURE FILM · KASHMIR VALLEY',
      title: FIRDOUS_FEATURE.title,
      meta: FIRDOUS_FEATURE.subtitle,
      description: FIRDOUS_FEATURE.synopsis,
      image: FIRDOUS_FEATURE.image,
      youtubeUrl: FIRDOUS_FEATURE.youtubeUrl,
    });
  };

  const progressPct = ((AUTO_CUT_SECONDS - countdown) / AUTO_CUT_SECONDS) * 100;

  return (
    <main>
      {/* Hero: UNTOUCHED 55/45 Split Clapperboard Studio Hero */}
      <Cinema3DHero
        onBackToMusic={onBackToMusic}
        onEnquire={onEnquire}
        onExploreServices={scrollToFeatured}
      />

      {/* =========================================
          SECTION 01 · #featured — Priority Film (21:9)
          ========================================= */}
      <section id="featured" className="fp-section">
        <div className="kfp-edge">
          <Reveal>
            <div className="fp-meta-row">
              <span style={{ color: 'var(--acc)' }}>
                01 — FEATURED · PRIORITY FILM
              </span>
              <span>FEATURE FILM · KASHMIR VALLEY</span>
            </div>

            <button
              type="button"
              onClick={openFirdousModal}
              className="fp-feature-btn"
              aria-label="Watch FIRDOUS teaser"
            >
              <img
                src={MEDIA_ASSETS.heroCover}
                alt="FIRDOUS — Kashmir Valley feature film still"
                referrerPolicy="no-referrer"
                className="fp-feature-img"
              />
              <div aria-hidden="true" className="fp-feature-scrim" />

              <span aria-hidden="true" className="fp-feature-play">
                <Play className="w-8 h-8 fill-current ml-1" />
              </span>

              <div className="fp-feature-overlay">
                <div>
                  <div
                    className="font-mono-tab text-[10.5px] sm:text-[11px] font-bold tracking-[0.22em] uppercase"
                    style={{ color: 'var(--acc)' }}
                  >
                    FEATURE FILM · ZOYA AFROZ &amp; ALI SAFFUDIN
                  </div>
                  <div className="fp-feature-title">FIRDOUS</div>
                </div>

                <span className="fp-feature-cta">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  WATCH TEASER
                </span>
              </div>
            </button>

            <p className="mt-5 text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-[720px]">
              A cinematic feature rooted in Kashmir’s landscapes, exploring
              family, identity, and resilience.
            </p>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 02 · #all-videos — 35mm Filmstrip
          ========================================= */}
      <section id="all-videos" className="fp-section fp-section--well">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">02 — ALL PRODUCTIONS</div>
            <h2 className="fp-h2">
              <span className="fp-h2__thin">Everything</span>
              <span className="fp-h2__black">filmed.</span>
            </h2>

            {/* Filter Pills (dims non-matching frames instead of removing!) */}
            <div
              className="fp-filters"
              role="tablist"
              aria-label="Filter productions"
            >
              {(
                ['ALL', 'FILMS & TV', 'MUSIC', 'ADS & OTT'] as StripCategory[]
              ).map((cat) => {
                const active = stripFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterClick(cat)}
                    className={`fp-filter-pill ${active ? 'is-active' : ''}`}
                  >
                    {cat} · {filterCounts[cat]}
                  </button>
                );
              })}
            </div>

            {/* 35mm Perforated Filmstrip */}
            <div className="fp-strip-shell">
              <div aria-hidden="true" className="fp-sprocket fp-sprocket--top" />

              <div
                className="fp-strip-row"
                role="listbox"
                aria-label="10-frame production filmstrip"
              >
                {FILMSTRIP_ITEMS.map((item, idx) => {
                  const isActive = idx === activeStripIdx;
                  const isDimmed =
                    stripFilter !== 'ALL' && item.category !== stripFilter;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => setActiveStripIdx(idx)}
                      className={`fp-frame ${isActive ? 'is-active' : ''} ${
                        isDimmed ? 'is-dimmed' : ''
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="fp-frame__img"
                      />
                      <span aria-hidden="true" className="fp-frame__scrim" />
                      <span className="fp-frame__content">
                        <span className="fp-frame__num">{item.num}</span>
                        <span className="fp-frame__title">{item.title}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className="fp-sprocket fp-sprocket--bottom"
              />
            </div>

            {/* Printed Frame Detail Block */}
            <div className="fp-frame-detail">
              <div
                aria-hidden="true"
                className="fp-stroke-num fp-detail-num"
              >
                {activeStripItem.num}
              </div>

              <div>
                <div
                  className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase"
                  style={{ color: 'var(--acc)' }}
                >
                  {activeStripItem.category} · {activeStripItem.meta}
                </div>
                <h3 className="fp-detail-title">{activeStripItem.title}</h3>
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-2xl mb-7">
                  {activeStripItem.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {activeStripItem.youtubeUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        openModalForItem({
                          code: activeStripItem.code,
                          kicker: activeStripItem.category,
                          title: activeStripItem.title,
                          meta: activeStripItem.meta,
                          description: activeStripItem.description,
                          image: activeStripItem.image,
                          youtubeUrl: activeStripItem.youtubeUrl,
                        })
                      }
                      className="fp-watch-btn"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      WATCH
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onEnquire(`Production Enquiry — ${activeStripItem.title}`)
                      }
                      className="fp-watch-btn"
                    >
                      ENQUIRE
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  {activeStripItem.youtubeUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onEnquire(`Production Enquiry — ${activeStripItem.title}`)
                      }
                      className="inline-flex items-center gap-2 h-[56px] px-7 rounded-full text-xs font-bold tracking-[0.16em] uppercase text-[var(--cream)] border border-[rgba(245,237,216,0.22)] hover:border-[var(--acc)] hover:text-[var(--acc)] transition-colors cursor-pointer"
                    >
                      ENQUIRE
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 03 · #desk — Broadcast Control Room
          ========================================= */}
      <section id="desk" className="fp-section">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">03 — PRODUCTION DESK</div>
            <h2 className="fp-h2">
              <span className="fp-h2__thin">One take,</span>
              <span className="fp-h2__black">no edits.</span>
            </h2>

            <div className="fp-console">
              <div className="fp-console-grid">
                {/* LEFT: Program Monitor */}
                <button
                  type="button"
                  onClick={() =>
                    openModalForItem({
                      code: `PGM-${programMonitor.code}`,
                      kicker: `PROGRAM · ${programMonitor.code}`,
                      title: programMonitor.title,
                      meta: programMonitor.subtitle,
                      description: programMonitor.formatNote,
                      image: programMonitor.image,
                      youtubeUrl: programMonitor.youtubeUrl,
                    })
                  }
                  className="fp-program"
                  aria-label={`Open ${programMonitor.title}`}
                >
                  <img
                    src={programMonitor.image}
                    alt={programMonitor.title}
                    referrerPolicy="no-referrer"
                    className="fp-program__img"
                  />
                  {cutFlashKey > 0 && (
                    <span
                      key={cutFlashKey}
                      aria-hidden="true"
                      className="fp-cut-flash"
                    />
                  )}

                  <div className="fp-program__top">
                    <span className="fp-tally-pill">
                      <span aria-hidden="true">●</span>
                      PROGRAM · {programMonitor.code}
                    </span>
                    <span className="fp-tc">{formatTimecode(tcSec)}</span>
                  </div>

                  <span aria-hidden="true" className="fp-program__play">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </span>

                  <div className="fp-lower-third">
                    <span
                      aria-hidden="true"
                      className="fp-lower-third__bar"
                    />
                    <div className="fp-lower-third__plate">
                      <div className="text-sm sm:text-base font-black text-[var(--cream)] leading-tight truncate">
                        {programMonitor.title}
                      </div>
                      <div className="font-mono-tab text-[9.5px] tracking-[0.14em] uppercase text-[var(--muted)] truncate mt-0.5">
                        {programMonitor.subtitle}
                      </div>
                    </div>
                  </div>
                </button>

                {/* CENTER: Dual Vertical VU Meters (hidden <1100px) */}
                <div className="fp-vu" aria-hidden="true">
                  <div className="fp-vu-col">
                    <div className="fp-vu-track">
                      <div
                        className="fp-vu-fill"
                        style={{ height: `${vuLevels[0]}%` }}
                      />
                      <div className="fp-vu-mask" />
                    </div>
                    <span className="fp-vu-label">L</span>
                  </div>
                  <div className="fp-vu-col">
                    <div className="fp-vu-track">
                      <div
                        className="fp-vu-fill"
                        style={{ height: `${vuLevels[1]}%` }}
                      />
                      <div className="fp-vu-mask" />
                    </div>
                    <span className="fp-vu-label">R</span>
                  </div>
                </div>

                {/* RIGHT: 2x2 Preview / Cue Monitor Grid */}
                <div className="fp-cue-grid">
                  {DESK_MONITORS.map((mon, idx) => {
                    const isPreview = idx === previewIdx;
                    return (
                      <button
                        key={mon.id}
                        type="button"
                        onMouseEnter={() => setPreviewIdx(idx)}
                        onClick={() => setPreviewIdx(idx)}
                        className={`fp-cue-card ${isPreview ? 'is-preview' : ''}`}
                      >
                        <img
                          src={mon.image}
                          alt={mon.title}
                          referrerPolicy="no-referrer"
                          className="fp-cue-card__img"
                        />
                        <span className="fp-cue-card__badge">
                          {isPreview ? '● PREVIEW' : 'CUE'}
                        </span>
                        <span className="fp-cue-card__label">{mon.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cue Bar */}
              <div className="fp-cue-bar">
                <div className="flex-1 min-w-[220px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs sm:text-sm font-extrabold tracking-tight text-[var(--cream)]">
                      NEXT{' '}
                      <span style={{ color: 'var(--acc)' }}>
                        {previewMonitor.title}
                      </span>
                    </span>
                    <span className="font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--faint)]">
                      AUTO-CUT IN {countdown} S
                    </span>
                  </div>
                  <div
                    className="h-[3px] w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: 'rgba(245, 237, 216, 0.14)' }}
                  >
                    <div
                      className="h-full transition-all duration-700 ease-linear"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: 'var(--acc)',
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => executeTake()}
                    className="fp-take-btn"
                  >
                    TAKE
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openModalForItem({
                        code: `PGM-${programMonitor.code}`,
                        kicker: `PROGRAM · ${programMonitor.code}`,
                        title: programMonitor.title,
                        meta: programMonitor.subtitle,
                        description: programMonitor.formatNote,
                        image: programMonitor.image,
                        youtubeUrl: programMonitor.youtubeUrl,
                      })
                    }
                    className="fp-watch-btn"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    WATCH
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm text-[var(--muted)]">
              {programMonitor.formatNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 04 · #pipeline — Proportional Scrubber
          ========================================= */}
      <section id="pipeline" className="fp-section fp-section--well">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">04 — PRODUCTION PIPELINE</div>
            <h2 className="fp-h2">
              <span className="fp-h2__thin">Concept to</span>
              <span className="fp-h2__black">final frame.</span>
            </h2>

            <div className="fp-pipe-wrap">
              {/* Floating Stroked Stage Numeral */}
              <div className="fp-pipe-float-track" aria-hidden="true">
                <div
                  className="fp-stroke-num fp-pipe-float-num"
                  style={{ '--x': `${stageCenterPct}%` } as React.CSSProperties}
                >
                  {activeStage.num}
                </div>
              </div>

              {/* Interactive Proportional Slider Bar */}
              <div
                ref={pipeBarRef}
                role="slider"
                tabIndex={0}
                aria-label="Production pipeline stage scrubber"
                aria-valuemin={1}
                aria-valuemax={PIPELINE_STAGES.length}
                aria-valuenow={stageIdx + 1}
                aria-valuetext={`${activeStage.num} ${activeStage.label}`}
                onPointerDown={handlePipePointerDown}
                onPointerMove={handlePipePointerMove}
                onPointerUp={handlePipePointerUp}
                onPointerCancel={handlePipePointerUp}
                onKeyDown={handlePipeKeyDown}
                className="fp-pipe-bar"
              >
                {PIPELINE_STAGES.map((stage, idx) => {
                  const isActive = idx === stageIdx;
                  return (
                    <div
                      key={stage.num}
                      style={{ flexGrow: stage.flex, flexBasis: 0 }}
                      className={`fp-pipe-seg ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="fp-pipe-seg-text">{stage.label}</span>
                      <span className="md:hidden">{stage.num}</span>
                    </div>
                  );
                })}
              </div>

              {/* Tick Ruler */}
              <div className="fp-pipe-ticks" aria-hidden="true">
                {PIPELINE_STAGES.map((stage, idx) => (
                  <div
                    key={stage.num}
                    style={{
                      flexGrow: stage.flex,
                      flexBasis: 0,
                      color: idx === stageIdx ? 'var(--acc)' : undefined,
                    }}
                    className="text-center"
                  >
                    {stage.num}
                  </div>
                ))}
              </div>
            </div>

            {/* 2-Column Stage Info Split */}
            <div className="fp-pipe-info">
              <div className="fp-pipe-media">
                {PIPELINE_STAGES.map((stage, idx) => (
                  <img
                    key={stage.num}
                    src={stage.image}
                    alt={`${stage.label} stage`}
                    referrerPolicy="no-referrer"
                    className={`fp-pipe-img ${idx === stageIdx ? 'is-active' : ''}`}
                  />
                ))}
              </div>

              <div>
                <div
                  className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase mb-3"
                  style={{ color: 'var(--acc)' }}
                >
                  {activeStage.range}
                </div>
                <p
                  className="font-light text-[var(--cream)] leading-[1.35] mb-6"
                  style={{ fontSize: 'clamp(22px, 2.1vw, 30px)' }}
                >
                  {activeStage.overview}
                </p>

                <ul className="space-y-2.5 text-sm text-[var(--muted)]">
                  {activeStage.services.map((svc) => (
                    <li
                      key={svc}
                      className="pb-2.5 flex items-center justify-between gap-3"
                      style={{ borderBottom: '1px solid var(--line)' }}
                    >
                      <span>{svc}</span>
                      <span
                        aria-hidden="true"
                        className="text-xs font-bold"
                        style={{ color: 'var(--acc)' }}
                      >
                        +
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 05 · #channel — Official Releases
          ========================================= */}
      <section id="channel" className="fp-section">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">05 — THE CHANNEL</div>
            <h2 className="fp-h2">
              <span className="fp-h2__thin">Official</span>
              <span className="fp-h2__black">releases.</span>
            </h2>

            <div className="fp-channel-grid">
              <div>
                <div className="font-mono-tab text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--faint)]">
                  YOUTUBE SUBSCRIBERS · @kishorefilmproductions
                </div>
                <div className="fp-stroke-num fp-sub-num">{subscriberCount}</div>
                <div className="font-mono-tab text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--muted)]">
                  OFFICIAL CHANNEL · 21 VIDEOS · 1.1M+ TOP RELEASE
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div
                  className={`fp-upcoming-card ${reminded ? 'is-reminded' : ''}`}
                >
                  <span className="fp-bell-circle" aria-hidden="true">
                    <Bell
                      key={bellRingKey}
                      className={`w-6 h-6 ${bellRingKey > 0 ? 'fp-bell-ring' : ''}`}
                    />
                  </span>
                  <div>
                    <div
                      className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-1"
                      style={{ color: 'var(--acc)' }}
                    >
                      UPCOMING SLATE
                    </div>
                    <div className="text-lg font-black tracking-tight text-[var(--cream)]">
                      FIRDOUS &amp; Next Releases
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleRemind}
                  aria-pressed={reminded}
                  className={`fp-remind-btn ${reminded ? 'is-reminded' : ''}`}
                >
                  {reminded ? (
                    <>
                      <Check className="w-4 h-4" />
                      REMINDER SET
                    </>
                  ) : (
                    <>
                      <Bell className="w-4 h-4" />
                      REMIND ME
                    </>
                  )}
                </button>

                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fp-sub-btn"
                >
                  SUBSCRIBE ON YOUTUBE
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="fp-stats-strip">
              <div className="fp-stat-block">
                <div className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--cream)]">
                  13K
                </div>
                <div className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--faint)] mt-2">
                  SUBSCRIBERS
                </div>
              </div>
              <div className="fp-stat-block">
                <div className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--cream)]">
                  200+
                </div>
                <div className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--faint)] mt-2">
                  AD SHOOTS
                </div>
              </div>
              <div className="fp-stat-block">
                <div className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--cream)]">
                  55+
                </div>
                <div className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--faint)] mt-2">
                  MUSIC VIDEOS
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FooterSection
        mode="films"
        onOpenEnquiry={onEnquire}
        onSwitchRoute={(next) => {
          if (onNavigateRoute) {
            onNavigateRoute(next);
          } else if (next === 'home') {
            onBackToMusic();
          }
        }}
        onToast={onToast}
      />
    </main>
  );
}
