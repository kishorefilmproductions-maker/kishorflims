import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  GALLERY_HONOUR_CARDS,
  GALLERY_SPOTLIGHT,
  GALLERY_WALL_ITEMS,
  GALLERY_YEAR_BOOKS,
  GALLERY_YEAR_RULER,
  GalleryCategory,
  GalleryLightboxItem,
} from '../data/kfpData';
import { FooterSection } from '../components/FooterSection';
import { MediaSlot, Reveal } from '../components/KfPrimitives';

export type AppRoute =
  | 'home'
  | 'films-production'
  | 'about'
  | 'awards-gallery'
  | 'contact';

interface AwardsGalleryPageProps {
  onNavigateRoute: (next: AppRoute) => void;
  onOpenEnquiry: (preselect?: string) => void;
  onToast: (msg: string) => void;
}

const SPOTLIGHT_DURATION_MS = 5000;
const BOOKSHELF_CYCLE_MS = 3500;
const REEL_STEP_PX = 1.5;
const REEL_TICK_MS = 30;

const FILTER_CATEGORIES: GalleryCategory[] = [
  'ALL',
  'AWARDS',
  'ON SET',
  'CELEBRITY',
  'PRESS',
];

const HONOUR_LABELS: Record<string, string> = {
  'dadasaheb-producer': 'Dadasaheb · Producer',
  'dadasaheb-house': 'Dadasaheb · House',
  'lot-2025': 'LOT Award 2025',
  'indian-excellence-midday': 'Excellence & Mid-Day',
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function AwardsGalleryPage({
  onNavigateRoute,
  onOpenEnquiry,
  onToast,
}: AwardsGalleryPageProps) {
  // =========================================================
  // Lightbox State (shared by Section 01 Spotlight & Section 02 Wall)
  // =========================================================
  const [lightboxItems, setLightboxItems] = useState<GalleryLightboxItem[] | null>(
    null
  );
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const lbCloseRef = useRef<HTMLButtonElement>(null);

  const isLightboxOpen = Boolean(lightboxItems && lightboxItems.length > 0);

  const openLightbox = useCallback(
    (items: GalleryLightboxItem[], startIdx: number, trigger?: HTMLElement | null) => {
      if (!items.length) return;
      lastTriggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
      setLightboxItems(items);
      setLightboxIdx(Math.max(0, Math.min(items.length - 1, startIdx)));
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightboxItems(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 30);
  }, []);

  // Body scroll lock & keyboard nav for Lightbox
  useEffect(() => {
    if (!isLightboxOpen || !lightboxItems) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => lbCloseRef.current?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIdx((i) => (i + 1) % lightboxItems.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIdx((i) => (i - 1 + lightboxItems.length) % lightboxItems.length);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen, lightboxItems, closeLightbox]);

  // =========================================================
  // Section 01 · Featured Honours Spotlight (21:9, 5000ms)
  // =========================================================
  const [spotIdx, setSpotIdx] = useState(0);
  const [spotProgress, setSpotProgress] = useState(0);
  const [spotPaused, setSpotPaused] = useState(false);

  useEffect(() => {
    if (spotPaused || isLightboxOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tickMs = 60;
    const id = window.setInterval(() => {
      setSpotProgress((prev) => {
        const next = prev + (tickMs / SPOTLIGHT_DURATION_MS) * 100;
        if (next >= 100) {
          setSpotIdx((curr) => (curr + 1) % GALLERY_SPOTLIGHT.length);
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => window.clearInterval(id);
  }, [spotPaused, isLightboxOpen]);

  const selectSpotlight = (idx: number) => {
    setSpotIdx((idx + GALLERY_SPOTLIGHT.length) % GALLERY_SPOTLIGHT.length);
    setSpotProgress(0);
  };

  // =========================================================
  // Section 02 · The Wall Continuous Horizontal Reel
  // =========================================================
  const [categoryFilter, setCategoryFilter] = useState<GalleryCategory>('ALL');
  const [yearFilter, setYearFilter] = useState<number | null>(null);
  const [honourFilter, setHonourFilter] = useState<string | null>(null);
  const [reelPlaying, setReelPlaying] = useState(true);
  const [reelHovered, setReelHovered] = useState(false);
  const [reelInView, setReelInView] = useState(false);
  const [centeredIdx, setCenteredIdx] = useState(0);
  const [manualPause, setManualPause] = useState(false);

  const wallSectionRef = useRef<HTMLElement>(null);
  const reelViewportRef = useRef<HTMLDivElement>(null);
  const reelCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragStateRef = useRef<{ active: boolean; startX: number; startLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    startLeft: 0,
    moved: false,
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      ALL: GALLERY_WALL_ITEMS.length,
      AWARDS: 0,
      'ON SET': 0,
      CELEBRITY: 0,
      PRESS: 0,
    };
    GALLERY_WALL_ITEMS.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const filteredWallItems = useMemo(() => {
    return GALLERY_WALL_ITEMS.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) {
        return false;
      }
      if (yearFilter !== null && item.year !== yearFilter) {
        return false;
      }
      if (honourFilter !== null && item.honourKey !== honourFilter) {
        return false;
      }
      return true;
    });
  }, [categoryFilter, yearFilter, honourFilter]);

  const yearMatchCounts = useMemo(() => {
    const map: Record<number, number> = {};
    GALLERY_YEAR_RULER.forEach((yr) => {
      map[yr] = 0;
    });
    GALLERY_WALL_ITEMS.forEach((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return;
      map[item.year] = (map[item.year] || 0) + 1;
    });
    return map;
  }, [categoryFilter]);

  // Reset horizontal reel position on filter change (never scrolls page vertically)
  useEffect(() => {
    setCenteredIdx(0);
    if (reelViewportRef.current) {
      reelViewportRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [categoryFilter, yearFilter, honourFilter]);

  // Observe whether #wall is in viewport before drifting
  useEffect(() => {
    const el = wallSectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setReelInView(entry.isIntersecting));
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track which card is closest to viewport horizontal center
  const updateCenteredCard = useCallback(() => {
    const vp = reelViewportRef.current;
    if (!vp) return;
    const vpRect = vp.getBoundingClientRect();
    const vpCenter = vpRect.left + vpRect.width / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    reelCardRefs.current.forEach((card, idx) => {
      if (!card || idx >= filteredWallItems.length) return;
      const r = card.getBoundingClientRect();
      const cardCenter = r.left + r.width / 2;
      const dist = Math.abs(cardCenter - vpCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setCenteredIdx(bestIdx);
  }, [filteredWallItems.length]);

  // Auto-drift reel (+1.5px every 30ms) — horizontal only, never vertical window scroll
  useEffect(() => {
    if (
      !reelPlaying ||
      reelHovered ||
      !reelInView ||
      manualPause ||
      isLightboxOpen ||
      filteredWallItems.length <= 1
    ) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      const vp = reelViewportRef.current;
      if (!vp || dragStateRef.current.active) return;
      const maxScroll = vp.scrollWidth - vp.clientWidth;
      if (maxScroll <= 8) return;
      if (vp.scrollLeft + REEL_STEP_PX >= maxScroll - 1) {
        vp.scrollLeft = 0;
      } else {
        vp.scrollLeft += REEL_STEP_PX;
      }
      updateCenteredCard();
    }, REEL_TICK_MS);

    return () => window.clearInterval(id);
  }, [
    reelPlaying,
    reelHovered,
    reelInView,
    manualPause,
    isLightboxOpen,
    filteredWallItems.length,
    updateCenteredCard,
  ]);

  const scrollReelToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(filteredWallItems.length - 1, idx));
      setCenteredIdx(clamped);
      const vp = reelViewportRef.current;
      const card = reelCardRefs.current[clamped];
      if (vp && card) {
        const targetLeft =
          card.offsetLeft - vp.clientWidth / 2 + card.offsetWidth / 2;
        vp.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    },
    [filteredWallItems.length]
  );

  const handleManualReelStep = (delta: number) => {
    setManualPause(true);
    setReelPlaying(false);
    scrollReelToIndex(centeredIdx + delta);
  };

  const handleFilterToWall = useCallback(
    (opts: { year?: number | null; honourKey?: string | null; category?: GalleryCategory }) => {
      if (opts.category !== undefined) setCategoryFilter(opts.category);
      else setCategoryFilter('ALL');
      setYearFilter(opts.year ?? null);
      setHonourFilter(opts.honourKey ?? null);
      setManualPause(false);
      setReelPlaying(true);
      const el = document.getElementById('wall');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const activeWallItem = filteredWallItems[centeredIdx] ?? filteredWallItems[0];
  const watermarkYear = activeWallItem?.year ?? yearFilter ?? 2026;
  const yearRulerIdx = Math.max(
    0,
    GALLERY_YEAR_RULER.indexOf(watermarkYear as (typeof GALLERY_YEAR_RULER)[number])
  );
  const rulerFillPct =
    GALLERY_YEAR_RULER.length > 1
      ? (yearRulerIdx / (GALLERY_YEAR_RULER.length - 1)) * 100
      : 0;

  // =========================================================
  // Section 03 · By Year Bookshelf (3500ms auto-cycle)
  // =========================================================
  const [activeBookIdx, setActiveBookIdx] = useState(4); // Start on 2023 Back-to-Back Acclaim
  const [shelfPaused, setShelfPaused] = useState(false);

  useEffect(() => {
    if (shelfPaused || isLightboxOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveBookIdx((prev) => (prev + 1) % GALLERY_YEAR_BOOKS.length);
    }, BOOKSHELF_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [shelfPaused, isLightboxOpen]);

  // =========================================================
  // Section 04 · 3D Flip Polaroid Honours Grid (touch flip)
  // =========================================================
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);

  const handlePolaroidTap = (id: string, honourKey: string, filterYear?: number) => {
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isCoarsePointer && flippedCardId !== id) {
      setFlippedCardId(id);
      return;
    }
    handleFilterToWall({ honourKey, year: filterYear ?? null, category: 'ALL' });
  };

  const activeSpotlight = GALLERY_SPOTLIGHT[spotIdx] ?? GALLERY_SPOTLIGHT[0];
  const wallLightboxItems: GalleryLightboxItem[] = useMemo(
    () =>
      filteredWallItems.map((item, idx) => ({
        id: item.id,
        indexLabel: `${pad2(idx + 1)} / ${pad2(filteredWallItems.length)}`,
        category: item.category,
        year: item.year,
        title: item.title,
        subtitle: item.subtitle,
        caption: item.caption,
        image: item.image,
      })),
    [filteredWallItems]
  );

  const activeLightboxItem =
    lightboxItems && lightboxItems[lightboxIdx] ? lightboxItems[lightboxIdx] : null;

  return (
    <main className="gal-page">
      {/* =========================================
          PAGE HEADER (.gal-pagehead)
          ========================================= */}
      <section id="awards-top" className="gal-pagehead">
        <div aria-hidden="true" className="gal-pagehead__watermark">
          GALLERY
        </div>

        <div className="kfp-edge w-full relative z-10 flex flex-col justify-between flex-1">
          <div className="gal-breadcrumb">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="hover:text-[var(--acc)] transition-colors cursor-pointer"
            >
              HOME
            </button>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--acc)' }}>AWARDS &amp; GALLERY</span>
          </div>

          <div className="gal-pagehead__row">
            <div className="gal-pagehead__title-wrap">
              <span aria-hidden="true" className="gal-pagehead__rule" />
              <h1>
                <span className="gal-pagehead__thin">Honours</span>
                <span className="gal-pagehead__black">In Frames.</span>
              </h1>
            </div>

            <div className="gal-pagehead__aside">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('wall');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-extrabold tracking-[0.16em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: 'var(--ink)',
                }}
              >
                VIEW WALL
                <ArrowDown className="w-4 h-4" />
              </button>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-[36ch]">
                Awards, ceremonies, on-set moments, and press archives since
                December 2017.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 01 · #featured — 21:9 Spotlight Stage
          ========================================= */}
      <section id="featured" className="gal-section">
        <div className="kfp-edge">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="kfp-section-eyebrow">
                01 — FEATURED HONOURS SPOTLIGHT
              </div>
              <h2 className="gal-h2">
                <span className="gal-h2__thin">Five verified</span>
                <span className="gal-h2__black">honours.</span>
              </h2>
            </div>

            <div className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--faint)]">
              {activeSpotlight.indexLabel} · {activeSpotlight.category}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div
              className="gal-spot-stage"
              onMouseEnter={() => setSpotPaused(true)}
              onMouseLeave={() => setSpotPaused(false)}
              onFocusCapture={() => setSpotPaused(true)}
              onBlurCapture={() => setSpotPaused(false)}
            >
              {/* 5 Crossfading Slides */}
              {GALLERY_SPOTLIGHT.map((slide, idx) => {
                const isActive = idx === spotIdx;
                return (
                  <div
                    key={slide.id}
                    className={`gal-spot-slide ${isActive ? 'is-active' : ''}`}
                    aria-hidden={!isActive}
                  >
                    <MediaSlot
                      src={slide.image}
                      alt={`${slide.title} — ${slide.subtitle}`}
                      className="w-full h-full"
                    />
                    <div aria-hidden="true" className="gal-spot-scrim" />
                  </div>
                );
              })}

              {/* Top 5 Interactive Progress Bars */}
              <div className="gal-spot-bars" role="tablist" aria-label="Featured honours slides">
                {GALLERY_SPOTLIGHT.map((slide, idx) => {
                  const scale =
                    idx < spotIdx
                      ? 1
                      : idx === spotIdx
                        ? Math.max(0.02, spotProgress / 100)
                        : 0;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === spotIdx}
                      aria-label={`Slide ${idx + 1}: ${slide.title} ${slide.subtitle}`}
                      onClick={() => selectSpotlight(idx)}
                      className="gal-spot-bar-btn"
                    >
                      <span className="gal-spot-bar-track">
                        <span
                          className="gal-spot-bar-fill"
                          style={{ transform: `scaleX(${scale})` }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Overlay Content */}
              <div className="gal-spot-content">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span
                      className="px-3 py-1 rounded-full font-mono-tab text-[10px] font-extrabold tracking-[0.18em] uppercase"
                      style={{
                        backgroundColor: 'var(--acc)',
                        color: 'var(--ink)',
                      }}
                    >
                      {activeSpotlight.category}
                    </span>
                    <span className="font-mono-tab text-xs font-bold tracking-[0.2em] text-[var(--cream)]/80">
                      {activeSpotlight.indexLabel}
                    </span>
                  </div>

                  <h3 className="gal-spot-title">{activeSpotlight.title}</h3>
                  <p className="font-mono-tab text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--cream)]/85 mt-3">
                    {activeSpotlight.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous honour"
                    onClick={() => selectSpotlight(spotIdx - 1)}
                    className="gal-circle-btn gal-circle-btn--outline"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next honour"
                    onClick={() => selectSpotlight(spotIdx + 1)}
                    className="gal-circle-btn gal-circle-btn--acc"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) =>
                      openLightbox(GALLERY_SPOTLIGHT, spotIdx, e.currentTarget)
                    }
                    className="gal-spot-full-btn"
                  >
                    VIEW FULL
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 02 · #wall — Continuous Horizontal Reel
          ========================================= */}
      <section
        id="wall"
        ref={wallSectionRef}
        className="gal-section gal-section--well"
      >
        <div aria-hidden="true" className="gal-wall-watermark">
          {watermarkYear}
        </div>

        <div className="kfp-edge relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="kfp-section-eyebrow">02 — THE WALL</div>
              <h2 className="gal-h2">
                <span className="gal-h2__thin">Archive</span>
                <span className="gal-h2__black">reel.</span>
              </h2>
            </div>

            {/* Header Transport */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-tab text-xs font-bold tracking-[0.22em] uppercase text-[var(--cream)] mr-1">
                {filteredWallItems.length
                  ? `${pad2(centeredIdx + 1)} / ${pad2(filteredWallItems.length)}`
                  : '00 / 00'}
              </span>

              <button
                type="button"
                aria-pressed={reelPlaying && !manualPause}
                onClick={() => {
                  setManualPause(false);
                  setReelPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-2 px-5 h-[56px] rounded-full font-mono-tab text-[11px] font-extrabold tracking-[0.16em] uppercase cursor-pointer transition-colors"
                style={{
                  border: '1.5px solid rgba(245, 237, 216, 0.28)',
                  backgroundColor: 'rgba(18, 17, 16, 0.72)',
                  color: 'var(--cream)',
                }}
              >
                {reelPlaying && !manualPause ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    PAUSE
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    PLAY
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Previous reel frame"
                onClick={() => handleManualReelStep(-1)}
                disabled={centeredIdx <= 0}
                className="gal-circle-btn gal-circle-btn--outline"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next reel frame"
                onClick={() => handleManualReelStep(1)}
                disabled={centeredIdx >= filteredWallItems.length - 1}
                className="gal-circle-btn gal-circle-btn--acc"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Pill Bar + Dismissible Cream Active Chip */}
          <div className="gal-filter-bar" role="group" aria-label="Filter gallery reel">
            {FILTER_CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategoryFilter(cat);
                    setHonourFilter(null);
                    setManualPause(false);
                  }}
                  className={`gal-filter-pill ${active ? 'is-active' : ''}`}
                >
                  {cat} · {categoryCounts[cat]}
                </button>
              );
            })}

            {yearFilter !== null && (
              <button
                type="button"
                onClick={() => setYearFilter(null)}
                className="gal-filter-chip"
                aria-label={`Remove ${yearFilter} year filter`}
              >
                {yearFilter}
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {honourFilter !== null && (
              <button
                type="button"
                onClick={() => setHonourFilter(null)}
                className="gal-filter-chip"
                aria-label="Remove honour filter"
              >
                {HONOUR_LABELS[honourFilter] ?? 'HONOUR'}
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Full-Width Horizontal Reel Viewport */}
        <div
          ref={reelViewportRef}
          className="gal-reel-viewport relative z-10"
          onMouseEnter={() => setReelHovered(true)}
          onMouseLeave={() => {
            setReelHovered(false);
            dragStateRef.current.active = false;
          }}
          onFocusCapture={() => setReelHovered(true)}
          onBlurCapture={() => setReelHovered(false)}
          onScroll={updateCenteredCard}
          onPointerDown={(e) => {
            const vp = reelViewportRef.current;
            if (!vp) return;
            dragStateRef.current = {
              active: true,
              startX: e.clientX,
              startLeft: vp.scrollLeft,
              moved: false,
            };
          }}
          onPointerMove={(e) => {
            const st = dragStateRef.current;
            const vp = reelViewportRef.current;
            if (!st.active || !vp) return;
            const dx = e.clientX - st.startX;
            if (Math.abs(dx) > 6) st.moved = true;
            vp.scrollLeft = st.startLeft - dx;
          }}
          onPointerUp={() => {
            dragStateRef.current.active = false;
          }}
        >
          {filteredWallItems.length === 0 ? (
            <div className="kfp-edge py-16 text-center">
              <p className="text-base text-[var(--muted)] mb-4">
                No archive frames match the current filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('ALL');
                  setYearFilter(null);
                  setHonourFilter(null);
                }}
                className="gal-filter-chip"
              >
                CLEAR FILTERS
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="gal-reel-track">
              {filteredWallItems.map((item, idx) => {
                const dist = Math.abs(idx - centeredIdx);
                const scale = dist === 0 ? 1.08 : dist === 1 ? 0.92 : 0.84;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      reelCardRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={(e) => {
                      if (dragStateRef.current.moved) return;
                      openLightbox(wallLightboxItems, idx, e.currentTarget);
                    }}
                    className={`gal-reel-card ${
                      dist === 0 ? 'is-center' : dist === 1 ? 'is-near' : ''
                    }`}
                    style={{ transform: `scale(${scale})` }}
                  >
                    <div className="aspect-[4/5] w-full">
                      <MediaSlot
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-4 flex flex-col gap-1.5 bg-[#151311]">
                      <div className="flex items-center justify-between gap-2 font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase">
                        <span style={{ color: 'var(--acc)' }}>
                          {item.num} · {item.category}
                        </span>
                        <span className="text-[var(--faint)]">{item.year}</span>
                      </div>
                      <div className="text-base font-extrabold tracking-tight text-[var(--cream)] line-clamp-1">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--muted)] line-clamp-1">
                        {item.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Year Ruler Below Reel (2017–2026) */}
        <div className="kfp-edge relative z-10 gal-ruler-wrap">
          <div className="gal-ruler-track" aria-hidden="true">
            <div
              className="gal-ruler-fill"
              style={{ width: `${rulerFillPct}%` }}
            />
          </div>
          <div className="gal-ruler-ticks">
            {GALLERY_YEAR_RULER.map((yr) => {
              const count = yearMatchCounts[yr] || 0;
              const isSelected = yearFilter === yr || watermarkYear === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  disabled={count === 0}
                  onClick={() => {
                    if (count === 0) return;
                    setHonourFilter(null);
                    setYearFilter((curr) => (curr === yr ? null : yr));
                    setManualPause(false);
                  }}
                  className={`gal-ruler-tick ${isSelected ? 'is-active' : ''} ${
                    count === 0 ? 'is-empty' : ''
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 03 · #years — Bookshelf (2017–2026)
          ========================================= */}
      <section id="years" className="gal-section">
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="kfp-section-eyebrow">03 — BY YEAR</div>
              <h2 className="gal-h2">
                <span className="gal-h2__thin">Archive</span>
                <span className="gal-h2__black">bookshelf.</span>
              </h2>
            </div>
            <span className="font-mono-tab text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--faint)]">
              SELECT A YEAR VOLUME
            </span>
          </Reveal>

          <Reveal delay={80} className="gal-shelf-stage">
            {/* Desktop Horizontal Spines (>=1000px) */}
            <div
              className="gal-shelf-desktop"
              onMouseEnter={() => setShelfPaused(true)}
              onMouseLeave={() => setShelfPaused(false)}
              onFocusCapture={() => setShelfPaused(true)}
              onBlurCapture={() => setShelfPaused(false)}
            >
              <div className="gal-shelf-row">
                {GALLERY_YEAR_BOOKS.map((book, idx) => {
                  const isOpen = idx === activeBookIdx;
                  const leanCls =
                    idx === activeBookIdx - 1
                      ? 'is-lean-left'
                      : idx === activeBookIdx + 1
                        ? 'is-lean-right'
                        : '';
                  return (
                    <div
                      key={book.year}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onMouseEnter={() => setActiveBookIdx(idx)}
                      onFocus={() => setActiveBookIdx(idx)}
                      onClick={() => setActiveBookIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveBookIdx(idx);
                        }
                      }}
                      className={`gal-spine ${isOpen ? 'is-open' : leanCls}`}
                      style={{
                        backgroundColor: book.shade,
                        height: `${isOpen ? 440 : Math.round(440 * (book.heightPct / 100))}px`,
                      }}
                    >
                      {!isOpen ? (
                        <div className="gal-spine__closed">
                          <span className="font-mono-tab text-[10px] font-bold tracking-[0.2em] opacity-55">
                            {pad2(idx + 1)}
                          </span>
                          <span className="gal-spine__vert-year">
                            {book.year}
                          </span>
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full opacity-50"
                            style={{ backgroundColor: 'var(--acc)' }}
                          />
                        </div>
                      ) : (
                        <div className="gal-spine__open-content">
                          <div className="flex flex-col gap-4">
                            <span className="font-mono-tab text-[11px] font-extrabold tracking-[0.22em] uppercase opacity-75">
                              VOLUME {pad2(idx + 1)} · ARCHIVE
                            </span>
                            <div
                              className="font-black tracking-tighter leading-none"
                              style={{ fontSize: 'clamp(56px, 6vw, 92px)' }}
                            >
                              {book.year}
                            </div>
                            <h3 className="text-2xl font-black tracking-tight leading-snug">
                              {book.title}
                            </h3>
                            <p className="text-sm font-medium leading-relaxed opacity-85 max-w-[34ch]">
                              {book.summary}
                            </p>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleFilterToWall({
                                  year: book.year,
                                  category: 'ALL',
                                  honourKey: null,
                                });
                              }}
                              className="mt-2 inline-flex items-center gap-2 self-start px-5 py-3 rounded-full font-mono-tab text-[11px] font-extrabold tracking-[0.14em] uppercase cursor-pointer transition-transform hover:-translate-y-0.5"
                              style={{
                                backgroundColor: '#121110',
                                color: 'var(--cream)',
                              }}
                            >
                              OPEN ON THE REEL
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* 3 Fanned Cream Polaroid 3:4 Prints */}
                          <div className="gal-polaroid-fan" aria-hidden="true">
                            {book.prints.map((src, pIdx) => (
                              <div key={pIdx} className="gal-mini-pol">
                                <div className="aspect-[3/4] w-full">
                                  <MediaSlot
                                    src={src}
                                    alt={book.printLabels[pIdx]}
                                    className="w-full h-full"
                                  />
                                </div>
                                <div className="gal-mini-pol__cap">
                                  {book.printLabels[pIdx]}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="gal-shelf-ledge" aria-hidden="true" />
            </div>

            {/* Mobile Vertical Accordion (<1000px) */}
            <div className="gal-shelf-accordion">
              {GALLERY_YEAR_BOOKS.map((book, idx) => {
                const isOpen = idx === activeBookIdx;
                return (
                  <div
                    key={book.year}
                    className={`gal-acc-bar ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setShelfPaused(true);
                        setActiveBookIdx(idx);
                      }}
                      className="gal-acc-trigger"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono-tab text-xs font-extrabold tracking-[0.16em]">
                          {book.year}
                        </span>
                        <span className="text-sm font-bold opacity-85">
                          {book.title}
                        </span>
                      </span>
                      <span className="font-mono-tab text-xs font-bold">
                        {isOpen ? '—' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="gal-acc-body">
                        <p className="text-sm font-medium leading-relaxed opacity-85 mb-4">
                          {book.summary}
                        </p>
                        <div className="grid grid-cols-3 gap-2.5 mb-5">
                          {book.prints.map((src, pIdx) => (
                            <div
                              key={pIdx}
                              className="bg-[var(--cream)] p-1.5 pb-4 rounded-sm"
                            >
                              <div className="aspect-[3/4] w-full">
                                <MediaSlot
                                  src={src}
                                  alt={book.printLabels[pIdx]}
                                  className="w-full h-full"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleFilterToWall({
                              year: book.year,
                              category: 'ALL',
                              honourKey: null,
                            })
                          }
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono-tab text-[11px] font-extrabold tracking-[0.14em] uppercase cursor-pointer"
                          style={{
                            backgroundColor: '#121110',
                            color: 'var(--cream)',
                          }}
                        >
                          OPEN ON THE REEL
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 04 · #honours — 3D Flip Polaroid Grid
          ========================================= */}
      <section id="honours" className="gal-section gal-section--well">
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="kfp-section-eyebrow">04 — TROPHY CASE</div>
              <h2 className="gal-h2">
                <span className="gal-h2__thin">Behind the</span>
                <span className="gal-h2__black">trophies.</span>
              </h2>
            </div>
            <span className="font-mono-tab text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--faint)]">
              HOVER OR TAP TO FLIP
            </span>
          </Reveal>

          <Reveal delay={80} className="gal-pol-grid">
            {GALLERY_HONOUR_CARDS.map((card) => {
              const isFlipped = flippedCardId === card.id;
              return (
                <div
                  key={card.id}
                  className={`gal-pol-slot ${isFlipped ? 'is-flipped' : ''}`}
                  style={
                    {
                      '--pol-tilt': card.tiltDeg,
                      '--tape-tilt': card.tapeDeg,
                    } as React.CSSProperties
                  }
                >
                  <span className="gal-pol-tape" aria-hidden="true" />
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      handlePolaroidTap(card.id, card.honourKey, card.filterYear)
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handlePolaroidTap(
                          card.id,
                          card.honourKey,
                          card.filterYear
                        );
                      }
                    }}
                    className="gal-pol-card"
                    aria-label={`${card.title} ${card.yearTag} — view citation`}
                  >
                    {/* Front: Cream Polaroid */}
                    <div className="gal-pol-face gal-pol-front">
                      <div className="flex-1 w-full overflow-hidden rounded-[2px]">
                        <MediaSlot
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="gal-pol-front__cap">
                        <span className="gal-pol-front__title">
                          {card.title}
                        </span>
                        <span className="font-mono-tab text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#121110]/70 shrink-0">
                          {card.yearTag}
                        </span>
                      </div>
                    </div>

                    {/* Back: Solid Accent Citation */}
                    <div className="gal-pol-face gal-pol-back">
                      <div>
                        <div className="font-mono-tab text-[10px] font-extrabold tracking-[0.22em] uppercase opacity-75 mb-2">
                          {card.category}
                        </div>
                        <h3 className="text-xl font-black tracking-tight leading-tight mb-4">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold leading-relaxed opacity-90">
                          {card.citation}
                        </p>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-[#121110]/20">
                        <div className="grid grid-cols-2 gap-3 font-mono-tab text-[10px] uppercase">
                          <div>
                            <div className="opacity-60 font-bold">YEAR</div>
                            <div className="font-extrabold mt-0.5">
                              {card.yearTag}
                            </div>
                          </div>
                          <div>
                            <div className="opacity-60 font-bold">TYPE</div>
                            <div className="font-extrabold mt-0.5">
                              {card.category}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFilterToWall({
                              honourKey: card.honourKey,
                              year: null,
                              category: 'AWARDS',
                            });
                          }}
                          className="w-full py-2.5 px-4 rounded-full font-mono-tab text-[10px] font-extrabold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
                          style={{
                            backgroundColor: '#121110',
                            color: 'var(--cream)',
                          }}
                        >
                          SHOW ON THE REEL
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* =========================================
          FULLSCREEN LIGHTBOX (.gal-lb)
          ========================================= */}
      {isLightboxOpen && lightboxItems && activeLightboxItem && (
        <div
          className="gal-lb"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div className="gal-lb__top">
            <div className="flex flex-wrap items-center gap-3 font-mono-tab text-xs font-bold tracking-[0.2em] uppercase">
              <span style={{ color: 'var(--acc)' }}>
                {pad2(lightboxIdx + 1)} / {pad2(lightboxItems.length)}
              </span>
              <span className="text-[var(--faint)]">·</span>
              <span className="text-[var(--cream)]">
                {activeLightboxItem.category}
              </span>
              <span className="text-[var(--faint)]">·</span>
              <span className="text-[var(--muted)]">
                {activeLightboxItem.year}
              </span>
            </div>

            <button
              ref={lbCloseRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="gal-lb__close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="gal-lb__stage">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setLightboxIdx(
                  (i) => (i - 1 + lightboxItems.length) % lightboxItems.length
                )
              }
              className="gal-circle-btn gal-circle-btn--outline"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="gal-lb__media">
              {activeLightboxItem.image.trim() ? (
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <div>
                    <div
                      className="font-mono-tab text-[11px] font-bold tracking-[0.24em] uppercase mb-2"
                      style={{ color: 'var(--acc)' }}
                    >
                      {activeLightboxItem.category} · {activeLightboxItem.year}
                    </div>
                    <div className="text-2xl sm:text-4xl font-black tracking-tight text-[var(--cream)]">
                      {activeLightboxItem.title}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={() =>
                setLightboxIdx((i) => (i + 1) % lightboxItems.length)
              }
              className="gal-circle-btn gal-circle-btn--acc"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-4">
            <div className="text-base sm:text-lg font-extrabold text-[var(--cream)]">
              {activeLightboxItem.title}
            </div>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              {activeLightboxItem.caption}
            </p>
          </div>

          <div className="gal-lb__thumbs" aria-label="Gallery thumbnails">
            {lightboxItems.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                aria-label={`View ${thumb.title}`}
                onClick={() => setLightboxIdx(idx)}
                className={`gal-lb__thumb ${idx === lightboxIdx ? 'is-active' : ''}`}
              >
                <MediaSlot
                  src={thumb.image}
                  alt={thumb.title}
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer linking all 5 pages */}
      <FooterSection
        mode="awards"
        onOpenEnquiry={onOpenEnquiry}
        onSwitchRoute={onNavigateRoute}
        onToast={onToast}
      />
    </main>
  );
}
