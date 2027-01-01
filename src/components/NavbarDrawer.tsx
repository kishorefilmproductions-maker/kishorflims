import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import {
  ACCENT_THEMES,
  AccentTheme,
  MusicTrack,
  SOCIAL_LINKS,
} from '../data/kfpData';
import { KfCrownMark } from './KfPrimitives';
import { VinylDisc } from './VinylDisc';

type AppRoute = 'home' | 'films-production' | 'about' | 'awards-gallery' | 'contact';

interface DrawerNavItem {
  num: string;
  sectionId: string;
  label: string;
  tag: string;
  href: string;
  desc: string;
  routeTarget?: AppRoute;
}

const PRIMARY_NAV_ITEMS: DrawerNavItem[] = [
  {
    num: '01',
    sectionId: 'top',
    label: 'Home',
    tag: 'HOME',
    href: '#top',
    desc: 'Glossy 12-inch vinyl showcase, top YouTube song & label links.',
    routeTarget: 'home',
  },
  {
    num: '02',
    sectionId: 'music',
    label: 'Music',
    tag: '7 YT',
    href: '#music',
    desc: 'Top songs, 8-release music journey & 35mm teaser stage.',
    routeTarget: 'home',
  },
  {
    num: '03',
    sectionId: 'films-top',
    label: 'Films',
    tag: 'CINEMA',
    href: '#films-top',
    desc: 'Interactive clapperboard, FIRDOUS, 200+ commercials & 17 services.',
    routeTarget: 'films-production',
  },
  {
    num: '04',
    sectionId: 'about-top',
    label: 'About',
    tag: 'STUDIO',
    href: '#about-top',
    desc: 'Legacy pillars, timeline, leadership & studio numbers.',
    routeTarget: 'about',
  },
  {
    num: '05',
    sectionId: 'awards-top',
    label: 'Awards',
    tag: 'GALLERY',
    href: '#awards-top',
    desc: 'Honours spotlight, reel wall, year shelf & flip cards.',
    routeTarget: 'awards-gallery',
  },
  {
    num: '06',
    sectionId: 'contact',
    label: 'Contact',
    tag: 'ENQUIRE',
    href: '#contact-top',
    desc: 'Film, music, brand, investor, talent & press enquiries.',
    routeTarget: 'contact',
  },
];

const ROUTE_SPY_SECTIONS: Record<AppRoute, string[]> = {
  home: ['top', 'music', 'music-journey', 'films', 'music-bridge', 'contact'],
  'films-production': [
    'films-top',
    'featured',
    'all-videos',
    'desk',
    'pipeline',
    'channel',
    'contact',
  ],
  about: [
    'about-top',
    'pillars',
    'story',
    'leadership',
    'numbers',
    'honours',
    'connect',
    'contact',
  ],
  'awards-gallery': [
    'awards-top',
    'featured',
    'wall',
    'years',
    'honours',
    'contact',
  ],
  contact: ['contact-top', 'who', 'write', 'find', 'follow', 'contact'],
};

const SHORT_THEME_LABELS: Record<AccentTheme, string> = {
  terracotta: 'TERRACOTTA',
  champagne: 'GOLD',
  royal: 'ROYAL',
  coral: 'CORAL',
  ice: 'ICE',
  paper: 'PAPER',
};

interface NavbarDrawerProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  accent: AccentTheme;
  onAccentChange: (theme: AccentTheme) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  activeTrack: MusicTrack;
  onOpenShowreel: () => void;
  onOpenEnquiry: (preselect?: string) => void;
  onToast: (msg: string) => void;
  route?: AppRoute;
  onNavigateRoute?: (next: AppRoute) => void;
}

export function NavbarDrawer({
  isOpen,
  onToggle,
  onClose,
  accent,
  onAccentChange,
  isPlaying,
  onTogglePlay,
  activeTrack,
  onOpenEnquiry,
  onToast,
  route = 'home',
  onNavigateRoute,
}: NavbarDrawerProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('top');

  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  // Floating header background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reset active section cleanly when switching pages
  useEffect(() => {
    setActiveSectionId(
      route === 'films-production'
        ? 'films-top'
        : route === 'about'
          ? 'about-top'
          : route === 'awards-gallery'
            ? 'featured'
            : route === 'contact'
              ? 'who'
              : 'top'
    );
  }, [route]);

  // Active scroll section spy so ● YOU ARE HERE stays live for the active page
  useEffect(() => {
    const sectionIds = ROUTE_SPY_SECTIONS[route];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  // Body scroll lock, Escape key, focus management
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = 'hidden';
      const t = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        }
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        burgerRef.current?.focus();
      }
    }
  }, [isOpen, onClose]);

  useEffect(
    () => () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    },
    []
  );

  const scrollToHref = useCallback((href: string, actionText?: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (actionText) {
        window.setTimeout(() => {
          const buttons = target.querySelectorAll('button');
          const match = Array.from(buttons).find((btn) =>
            btn.textContent?.toUpperCase().includes(actionText.toUpperCase())
          );
          if (match) match.click();
        }, 280);
      }
    }
  }, []);

  const handleNavigate = (item: DrawerNavItem, actionText?: string) => {
    onClose();
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    const needsRouteSwitch =
      item.routeTarget && onNavigateRoute && item.routeTarget !== route;

    if (needsRouteSwitch && item.routeTarget && onNavigateRoute) {
      onNavigateRoute(item.routeTarget);
      const isPageTop =
        item.href === '#top' ||
        item.href === '#films-top' ||
        item.href === '#about-top' ||
        item.href === '#awards-top' ||
        item.href === '#contact-top';
      if (!isPageTop) {
        scrollTimerRef.current = window.setTimeout(() => {
          scrollToHref(item.href, actionText);
        }, 120);
      }
      return;
    }

    setActiveSectionId(item.sectionId);
    scrollToHref(item.href, actionText);
  };

  const displayNavItems = PRIMARY_NAV_ITEMS;

  return (
    <>
      {/* Minimal Floating Header — Crown Crest Left + Razor-Sharp .burger Right */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        style={
          scrolled
            ? {
                backgroundColor: 'rgba(18, 17, 16, 0.84)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--line)',
              }
            : undefined
        }
      >
        <div className="kfp-edge flex items-center justify-between gap-3">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateRoute) onNavigateRoute('home');
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group shrink-0"
            aria-label="Kishore Film Productions — Home"
          >
            <KfCrownMark className="transition-transform duration-300 group-hover:scale-105" />
            <span className="hidden sm:flex flex-col leading-none text-[#f5edd8]">
              <span className="text-[11px] font-light tracking-[0.26em] uppercase whitespace-nowrap">
                Kishore Film
              </span>
              <span className="text-xs sm:text-[13px] font-black tracking-[0.14em] uppercase whitespace-nowrap mt-0.5">
                Productions
              </span>
            </span>
          </a>

          {/* Razor-sharp 48x48px transparent 3-bar hamburger morphing to × */}
          <button
            ref={burgerRef}
            type="button"
            onClick={onToggle}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            className="burger"
          >
            <span className="burger__bar" aria-hidden="true" />
            <span className="burger__bar" aria-hidden="true" />
            <span className="burger__bar" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Blurred Full-Screen Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`menu-overlay ${isOpen ? 'is-open' : ''}`}
      />

      {/* Slide-Out Drawer Panel (#site-menu) */}
      <aside
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Studio navigation menu"
        className={`menu ${isOpen ? 'is-open' : ''}`}
      >
        {/* Header — NO divider lines */}
        <div className="menu__head">
          <span className="menu__eyebrow">MENU</span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="menu__close"
          >
            ×
          </button>
        </div>

        {/* Mini-Player Card synced to live YouTube playlist state */}
        <div className="menu__player">
          <div className="w-[46px] h-[46px] shrink-0">
            <VinylDisc isPlaying={isPlaying} compact fastSpin />
          </div>
          <div className="flex-1 min-w-0">
            <div className="menu__player-eyebrow">
              <span aria-hidden="true">●</span>{' '}
              {isPlaying ? 'NOW PLAYING' : 'TOP SONG'}
            </div>
            <div className="menu__player-track">
              <strong className="font-extrabold">{activeTrack.title}</strong>
              <span className="menu__player-artist"> — {activeTrack.artist}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause playback' : 'Play track'}
            className="menu__player-btn"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>
        </div>

        {/* Numbered Navigation Links — tap any row to open that page directly */}
        <nav aria-label="Studio pages" className="menu__nav">
          {displayNavItems.map((item, idx) => {
            const isOnMusicSection =
              route === 'home' &&
              ['music', 'music-journey', 'films', 'music-bridge'].includes(
                activeSectionId
              );
            const isHere =
              (item.num === '06' && (route === 'contact' || activeSectionId === 'contact')) ||
              (activeSectionId !== 'contact' &&
                ((item.num === '01' && route === 'home' && !isOnMusicSection) ||
                  (item.num === '02' && isOnMusicSection) ||
                  (item.num === '03' && route === 'films-production') ||
                  (item.num === '04' && route === 'about') ||
                  (item.num === '05' && route === 'awards-gallery')));
            return (
              <div
                key={`${route}-${item.num}`}
                className={`menu__item ${isOpen ? 'is-in' : ''} ${
                  isHere ? 'is-here' : ''
                }`}
                style={{ transitionDelay: isOpen ? `${0.2 + idx * 0.04}s` : '0s' }}
              >
                <div className="menu__row-inner">
                  <button
                    type="button"
                    onClick={() => handleNavigate(item)}
                    className="menu__row-btn"
                  >
                    <span className="menu__num">{item.num}</span>
                    <span className="menu__label">{item.label}</span>
                    <span className="menu__meta">
                      {isHere ? (
                        <span className="menu__here-badge">
                          <span aria-hidden="true">●</span> YOU ARE HERE
                        </span>
                      ) : (
                        <span>{item.tag}</span>
                      )}
                    </span>
                  </button>

                  {/* Hover / Focus 1-line Description Reveal (grid-template-rows 0fr -> 1fr) */}
                  <div className="menu__desc-wrap">
                    <div className="menu__desc-inner">
                      <p className="menu__desc">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Footer — Scrolls Naturally on Short Screens */}
        <div className="menu__foot">
          {/* Expanding Pill Theme Picker */}
          <div className="menu__theme">
            <div className="menu__theme-head">
              <span className="menu__theme-title">THEME</span>
              <span className="menu__theme-sub">STUDIO PALETTE</span>
            </div>
            <div className="menu__swatches" role="group" aria-label="Studio accent palette">
              {ACCENT_THEMES.map((t) => {
                const active = accent === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={`Switch theme to ${t.label}`}
                    onClick={() => {
                      onAccentChange(t.id);
                      onToast(`Accent switched to ${t.label}`);
                    }}
                    className={`menu__swatch ${active ? 'is-active' : ''}`}
                    style={{ backgroundColor: t.swatch }}
                  >
                    <span className="menu__swatch-label">
                      {SHORT_THEME_LABELS[t.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTA Row */}
          <div className="menu__ctas">
            <button
              type="button"
              onClick={onTogglePlay}
              className="menu__cta-play"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  PAUSE
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                  LISTEN NOW
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEnquiry('Production Enquiry');
              }}
              className="menu__cta-enquire"
            >
              ENQUIRE
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Social Pill Chips */}
          <div className="menu__socials">
            {SOCIAL_LINKS.map((s) =>
              s.url ? (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu__social-chip"
                >
                  {s.label.toUpperCase()}
                </a>
              ) : (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => onToast(`${s.label}: ${s.status}`)}
                  className="menu__social-chip"
                >
                  {s.label.toUpperCase()}
                </button>
              )
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
