import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  MEDIA_ASSETS,
  MusicTrack,
  SOCIAL_LINKS,
} from '../data/kfpData';
import { VinylDisc } from './VinylDisc';

const HERO_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1600&q=85';

const HERO_YT_COVER = 'https://i.ytimg.com/vi/KOcOk9qzWAQ/maxresdefault.jpg';

const LISTEN_ON_LINKS = [
  {
    name: 'YouTube Music',
    url: 'https://music.youtube.com/watch?v=KOcOk9qzWAQ',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@kishorefilmproductions',
  },
  {
    name: 'Netflix',
    note: 'Streaming ecosystem · Official link coming soon',
  },
  {
    name: 'Prime Video',
    note: 'Streaming ecosystem · Official link coming soon',
  },
  {
    name: 'ZEE5',
    note: 'Streaming ecosystem · Official link coming soon',
  },
];

interface HeroSectionProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  activeTrack: MusicTrack;
  onOpenShowreel: () => void;
  onOpenFirdous: () => void;
  onToast: (msg: string) => void;
}

export function HeroSection({
  isPlaying,
  onTogglePlay,
  activeTrack,
  onOpenShowreel,
  onToast,
}: HeroSectionProps) {
  // Ordered fallback chain so the hero cover always renders a rich cinematic frame
  const candidateImages = [
    MEDIA_ASSETS.heroCover?.trim(),
    HERO_YT_COVER,
    HERO_FALLBACK_IMAGE,
  ].filter(Boolean) as string[];

  const [imgStep, setImgStep] = useState(0);
  const currentCover = candidateImages[imgStep] ?? '';

  useEffect(() => {
    setImgStep(0);
  }, [MEDIA_ASSETS.heroCover]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const trackLabelTitle = activeTrack.title.toUpperCase();
  const trackLabelSub = activeTrack.badge
    ? `${activeTrack.badge} · YT`
    : '1.1M Views · YT';

  return (
    <section
      id="top"
      className="hero"
      style={{ borderBottom: '1px solid var(--line)' }}
    >
      {/* =========================================
          LEFT 61.25% FULL-BLEED SHARP COVER PANEL
          ========================================= */}
      <div className="hero__cover">
        {/* Atmospheric Multi-Layer Fallback Backdrop (always rich even offline) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 32% 38%, rgba(220,133,86,0.20) 0%, rgba(27,26,24,0.85) 55%, #0e0d0c 100%)',
          }}
        />

        {/* High-Resolution Moody Cover Image */}
        {currentCover && (
          <img
            src={currentCover}
            alt="Kishore Film Productions cinematic showcase artwork"
            referrerPolicy="no-referrer"
            onError={() =>
              setImgStep((prev) =>
                prev + 1 < candidateImages.length ? prev + 1 : prev
              )
            }
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{
              filter: 'contrast(1.08) brightness(0.76) saturate(0.84)',
            }}
          />
        )}

        {/* Subtle Film Grain Texture Overlay */}
        <div aria-hidden="true" className="hero__grain" />

        {/* Razor-Sharp Contrast Scrim (.hero__cover::after equivalent + bottom fade) */}
        <div aria-hidden="true" className="hero__cover-scrim" />

        {/* Vertical Rotated Edge Label inside right edge of cover */}
        <div
          aria-hidden="true"
          className="hero__vert hidden xl:flex flex-col items-center gap-3.5"
        >
          <span className="hero__vert-line" />
          <span className="hero__vert-text">Honouring Legacy</span>
          <span className="hero__vert-line" />
        </div>

        {/* Hero Editorial Copy Block (z-index: 3, padding-left: 2.344vw) */}
        <div className="hero__copy">
          {/* Eyebrow Row */}
          <div className="hero-enter hero-enter--1 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-3 mb-6 sm:mb-9">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase text-[#f5edd8]"
              style={{
                border: '1px solid rgba(245, 237, 216, 0.30)',
                backgroundColor: 'rgba(18, 17, 16, 0.42)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              Music &amp; Cinema
            </span>
            <span
              className="text-[#f5edd8]/30 font-light hidden sm:inline"
              aria-hidden="true"
            >
              |
            </span>
            <span className="font-mono-tab text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#cfc7b4]">
              <span className="sm:hidden text-[#f5edd8]/35 mr-1.5">|</span>
              Mumbai, India · Est. Dec 2017
            </span>
          </div>

          {/* Stacked H1 with Vertical 2px var(--acc) Hairline Rule */}
          <div className="relative mb-5 sm:mb-7">
            <span aria-hidden="true" className="hero__accent-rule" />
            <h1 className="hero__title">
              <span className="hero__title-thin hero-enter hero-enter--2">Kishore Film</span>
              <span className="hero__title-black hero-enter hero-enter--3">
                Productions<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h1>
          </div>

          {/* Lead Copy */}
          <p className="hero__lead hero-enter hero-enter--4">
            Honouring Legacy. Creating Cinema. Inspiring Generations. 7+ top
            YouTube releases, 55+ music videos &amp; 200+ ad shoots.
          </p>

          {/* Primary Action Pills */}
          <div className="hero-enter hero-enter--5 flex flex-wrap items-center gap-3 mt-6 sm:mt-8">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause track' : 'Listen now'}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--acc)',
                color: 'var(--ink)',
              }}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Listen Now
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenShowreel}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase text-[#f5edd8] transition-all duration-200 hover:bg-[#f5edd8]/12 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              style={{ border: '1px solid rgba(245, 237, 216, 0.36)' }}
            >
              Watch Video
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Strip STRICTLY Inside Left 61.25% Cover Panel */}
        <div className="hero__strip hero-enter hero-enter--6">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-x-5 gap-y-3 text-[#f5edd8]">
            <div className="col-span-2 sm:col-span-1 flex sm:flex-col items-baseline sm:items-start gap-2 sm:gap-0 pb-2 sm:pb-0 border-b sm:border-b-0 border-[#f5edd8]/12">
              <span className="font-mono-tab text-[9.5px] tracking-[0.18em] uppercase text-[#8f887a]">
                Founded
              </span>
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase sm:mt-0.5">
                Dec 2017
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono-tab text-[9.5px] tracking-[0.18em] uppercase text-[#8f887a]">
                55+
              </span>
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase mt-0.5">
                Music Videos
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono-tab text-[9.5px] tracking-[0.18em] uppercase text-[#8f887a]">
                200+
              </span>
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase mt-0.5">
                Ad Shoots
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono-tab text-[9.5px] tracking-[0.18em] uppercase text-[#8f887a]">
                1.1M+
              </span>
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase mt-0.5">
                Top Song
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollTo('#portfolio')}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[#f5edd8] hover:text-[var(--acc)] transition-colors cursor-pointer sm:ml-auto justify-self-start self-end sm:self-auto whitespace-nowrap"
            >
              All Work
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          MOBILE/TABLET BAND 2: UNCOVERED PHOTOREALISTIC 12" LP
          ========================================= */}
      <div className="hero__disc-band xl:hidden">
        <div className="hero__disc-mobile-wrap">
          <VinylDisc
            isPlaying={isPlaying}
            sideLabel={`SIDE ${activeTrack.side}`}
            labelTitle={trackLabelTitle}
            labelSub={trackLabelSub}
          />
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause track' : 'Play track'}
            aria-pressed={isPlaying}
            className="hero__listen hero__listen--mobile"
          >
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full kfp-badge-spin"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="heroBadgeMobile"
                  d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                />
              </defs>
              <text
                fill="#121110"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '8.4px',
                  fontWeight: 800,
                  letterSpacing: '0.13em',
                }}
              >
                <textPath href="#heroBadgeMobile" startOffset="0%">
                  {isPlaying
                    ? 'NOW PLAYING · PYAAR DI DRIFT · '
                    : 'PLAY PYAAR DI DRIFT · LISTEN · '}
                </textPath>
              </text>
            </svg>
            <span className="hero__listen-core">
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* =========================================
          DESKTOP PHOTOREALISTIC 12-INCH VINYL LP
          Centered EXACTLY on the 61.25% cover seam (z-index: 1)
          ========================================= */}
      <div className="hero__disc-stage hidden xl:block pointer-events-none" aria-hidden="true">
        <VinylDisc
          isPlaying={isPlaying}
          sideLabel={`SIDE ${activeTrack.side}`}
          labelTitle={trackLabelTitle}
          labelSub={trackLabelSub}
        />
      </div>

      {/* Rotating Cream Circular Play Badge anchored on lower-right rim (z-index: 6) */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause track' : 'Play track'}
        aria-pressed={isPlaying}
        className="hero__listen hero__listen--desktop hidden xl:flex"
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full kfp-badge-spin"
          aria-hidden="true"
        >
          <defs>
            <path
              id="heroBadgeDesktop"
              d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <text
            fill="#121110"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '8.3px',
              fontWeight: 800,
              letterSpacing: '0.135em',
            }}
          >
            <textPath href="#heroBadgeDesktop" startOffset="0%">
              {isPlaying
                ? 'NOW PLAYING · PYAAR DI DRIFT · '
                : 'PLAY PYAAR DI DRIFT · LISTEN · '}
            </textPath>
          </text>
        </svg>
        <span className="hero__listen-core">
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </span>
      </button>

      {/* =========================================
          FAR-RIGHT UTILITY RAIL (z-index: 4)
          ========================================= */}
      <aside className="hero__rail">
        <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-1 gap-7 xl:gap-8 xl:items-end xl:text-right my-auto w-full">
          {/* LISTEN ON */}
          <div className="flex flex-col xl:items-end">
            <span className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-3.5">
              Listen On
            </span>
            <ul className="flex flex-col gap-2 xl:items-end">
              {LISTEN_ON_LINKS.map((item) => (
                <li key={item.name}>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--cream)] hover:text-[var(--acc)] transition-colors whitespace-nowrap"
                    >
                      {item.name}
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--faint)]" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToast(`${item.name}: ${item.note}`)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--cream)] hover:text-[var(--acc)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {item.name}
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--faint)]" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Thin 34px Horizontal Divider */}
          <div
            className="hidden xl:block h-px ml-auto"
            style={{ width: '34px', backgroundColor: 'var(--line-3)' }}
            aria-hidden="true"
          />

          {/* TOP TRACK */}
          <div className="flex flex-col xl:items-end">
            <span className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-2">
              Top Track
            </span>
            <div className="text-base xl:text-[17px] font-black tracking-tight text-[var(--cream)] leading-tight">
              Pyaar Di Drift
            </div>
            <div className="text-xs text-[var(--muted)] mb-3">
              1.1M Views · YouTube
            </div>
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-1.5 font-mono-tab text-[11px] font-bold tracking-[0.14em] uppercase hover:opacity-80 transition-opacity cursor-pointer"
              style={{ color: 'var(--acc)' }}
            >
              {isPlaying && activeTrack.code === 'A1' ? 'Pause' : 'Play'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom-Pinned Socials */}
        <div className="mt-8 xl:mt-0 pt-5 xl:pt-0 border-t xl:border-t-0 border-[var(--line)] flex flex-wrap xl:flex-col xl:items-end gap-x-5 gap-y-2 w-full">
          {SOCIAL_LINKS.filter((s) =>
            ['Instagram', 'YouTube', 'LinkedIn'].includes(s.label)
          ).map((s) =>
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
                onClick={() => onToast(`${s.label}: ${s.status}`)}
                className="font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--faint)] hover:text-[var(--acc)] transition-colors cursor-pointer"
              >
                {s.label}
              </button>
            )
          )}
        </div>
      </aside>
    </section>
  );
}
