import React, { useState } from 'react';
import { ArrowRight, ArrowUp, MapPin } from 'lucide-react';
import {
  FILMS_MARQUEE_ITEMS,
  MEDIA_ASSETS,
  MUSIC_MARQUEE_ITEMS,
  SEEN_ON_PLATFORMS,
  SOCIAL_LINKS,
} from '../data/kfpData';
import { KfCrownMark } from './KfPrimitives';

interface FooterSectionProps {
  mode?: 'music' | 'films';
  onOpenEnquiry: (preselect?: string) => void;
  onSwitchRoute?: (next: 'home' | 'films-production') => void;
  onToast: (msg: string) => void;
}

const MUSIC_FOOTER_LINKS = [
  { label: 'Home (Vinyl Hero)', href: '#top' },
  { label: 'Top Songs (7 YT)', href: '#music' },
  { label: 'Music Journey (8)', href: '#music-journey' },
  { label: 'Music Teasers (35mm)', href: '#films' },
  { label: 'Labels & Stats', href: '#music-bridge' },
];

const FILMS_FOOTER_LINKS = [
  { label: 'Clapperboard Hero', href: '#films-top' },
  { label: 'Featured Cinema', href: '#portfolio' },
  { label: 'Studio & Founders', href: '#about' },
  { label: 'All 17 Services', href: '#production-services' },
  { label: 'Awards & Spotlight', href: '#spotlight' },
];

export function FooterSection({
  mode = 'music',
  onOpenEnquiry,
  onSwitchRoute,
  onToast,
}: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const isFilms = mode === 'films';

  const marqueeItems = isFilms ? FILMS_MARQUEE_ITEMS : MUSIC_MARQUEE_ITEMS;
  const exploreLinks = isFilms ? FILMS_FOOTER_LINKS : MUSIC_FOOTER_LINKS;
  const watermarkText = isFilms ? 'CINEMA' : 'MUSIC';

  const handleQuickConnect = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      onToast('Please enter a valid email address to connect.');
      return;
    }
    onToast('Thank you — our Mumbai desk will connect shortly.');
    setEmail('');
  };

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden pt-20 sm:pt-28"
      style={{
        backgroundColor: 'var(--well)',
        color: 'var(--cream)',
        borderTop: '1px solid var(--line)',
      }}
    >
      {/* Subtle Monochrome Backdrop Spotlight */}
      {MEDIA_ASSETS.heroCover && (
        <div
          aria-hidden="true"
          className="kfp-foot-drift pointer-events-none absolute inset-0 opacity-[0.09] bg-cover bg-center grayscale"
          style={{
            backgroundImage: `url(${MEDIA_ASSETS.heroCover})`,
            maskImage:
              'radial-gradient(ellipse 68% 68% at 50% 42%, black 20%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 68% at 50% 42%, black 20%, transparent 80%)',
          }}
        />
      )}

      {/* Architectural Outlined Watermark */}
      <div
        aria-hidden="true"
        className="kfp-ghost pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 text-[clamp(5.5rem,19vw,17rem)] tracking-[0.06em] whitespace-nowrap opacity-60"
      >
        {watermarkText}
      </div>

      <div className="kfp-edge relative z-10">
        {/* Main Asymmetric Footer Grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16"
          style={{ borderBottom: '1px solid var(--line-2)' }}
        >
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <KfCrownMark />
                <span
                  className="font-mono-tab text-[11px] font-bold tracking-[0.2em] uppercase"
                  style={{ color: 'var(--acc)' }}
                >
                  07 · Contact &amp; Collaborations
                </span>
              </div>
              <h2 className="mb-8">
                <span className="block kfp-h-thin text-[clamp(2.3rem,5.2vw,4.5rem)]">
                  {isFilms ? "Let's Create" : "Let's Produce"}
                </span>
                <span className="block kfp-h-black text-[clamp(2.55rem,5.8vw,5rem)]">
                  {isFilms ? 'Cinema' : 'Music'}
                  <span style={{ color: 'var(--acc)' }}>.</span>
                </span>
              </h2>

              {/* Pill Newsletter / Connect Form */}
              <form
                onSubmit={handleQuickConnect}
                className="max-w-lg flex flex-col sm:flex-row gap-2.5 p-1.5 rounded-full"
                style={{
                  backgroundColor: 'var(--surface)',
                  boxShadow: 'inset 0 0 0 1px var(--line-2)',
                }}
              >
                <label htmlFor={`kfp-quick-email-${mode}`} className="sr-only">
                  Your email
                </label>
                <input
                  id={`kfp-quick-email-${mode}`}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none text-[var(--cream)] placeholder:text-[var(--faint)]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: 'var(--acc)',
                    color: 'var(--ink)',
                  }}
                >
                  Connect
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* 3 Link Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
              <div>
                <h3 className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-4">
                  {isFilms ? 'Films & Studio' : 'Music'}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {exploreLinks.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(item.href);
                        }}
                        className="text-[var(--muted)] hover:text-[var(--acc)] font-medium transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  {onSwitchRoute && (
                    <li className="pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onSwitchRoute(isFilms ? 'home' : 'films-production')
                        }
                        className="font-bold hover:opacity-80 transition-opacity cursor-pointer"
                        style={{ color: 'var(--acc)' }}
                      >
                        {isFilms
                          ? 'Switch to Music →'
                          : 'Explore Films & Production →'}
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-4">
                  {isFilms ? 'Platforms' : 'Listen & Watch'}
                </h3>
                <ul className="space-y-2.5 text-sm mb-5">
                  {SEEN_ON_PLATFORMS.map((p) => (
                    <li key={p.name}>
                      <button
                        type="button"
                        onClick={() => onToast(`${p.name}: ${p.note}`)}
                        className="text-[var(--muted)] hover:text-[var(--acc)] font-medium transition-colors cursor-pointer"
                      >
                        {p.name}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3 font-mono-tab text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                  {SOCIAL_LINKS.map((s) =>
                    s.url ? (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[var(--acc)] transition-colors"
                      >
                        {s.label} ↗
                      </a>
                    ) : (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => onToast(`${s.label}: ${s.status}`)}
                        className="hover:text-[var(--acc)] transition-colors cursor-pointer"
                      >
                        {s.label}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-4">
                  Studio
                </h3>
                <div className="space-y-4 text-sm text-[var(--muted)]">
                  <div className="flex items-start gap-2">
                    <MapPin
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--acc)' }}
                    />
                    <span className="text-[var(--cream)] font-medium">
                      Mumbai, Maharashtra, India
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--faint)]">
                    Honouring Legacy. Creating Cinema. Inspiring Generations.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(
                        isFilms
                          ? 'Films & Production Enquiry'
                          : 'Music Video Enquiry'
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-mono-tab text-[11px] font-bold tracking-[0.14em] uppercase hover:opacity-80 transition-opacity cursor-pointer"
                    style={{ color: 'var(--acc)' }}
                  >
                    Start an Enquiry
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Solid #1b1a18 Rounded BUSINESS ENQUIRIES Card */}
          <div className="lg:col-span-4 lg:mt-6">
            <div
              className="rounded-[16px] p-7 sm:p-8 flex flex-col justify-between gap-7"
              style={{
                backgroundColor: '#1b1a18',
                border: '1px solid rgba(245, 237, 216, 0.14)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div>
                <div
                  className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-2.5"
                  style={{ color: 'var(--acc)' }}
                >
                  {isFilms ? 'Production Enquiries' : 'Music & Label Desk'}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--cream)] leading-tight mb-3">
                  {isFilms
                    ? 'Start Your Next Production'
                    : 'Launch Your Next Release'}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed mb-6">
                  {isFilms
                    ? 'Booking feature films, brand commercials, OTT originals, television shows, and celebrity line production out of Mumbai.'
                    : 'Producing high-impact music videos, label singles, artist collaborations, and 4K visual rollouts out of Mumbai.'}
                </p>

                {/* Highlight Stats inside Card */}
                <div
                  className="grid grid-cols-2 gap-3 pt-5"
                  style={{ borderTop: '1px solid var(--line-2)' }}
                >
                  <div
                    className="rounded-xl p-3.5"
                    style={{
                      backgroundColor: '#121110',
                      border: '1px solid rgba(245, 237, 216, 0.1)',
                    }}
                  >
                    <div className="text-xl font-black text-[var(--cream)]">
                      {isFilms ? '200+' : '55+'}
                    </div>
                    <div className="font-mono-tab text-[9px] uppercase tracking-[0.14em] text-[var(--faint)] mt-0.5">
                      {isFilms ? 'Ad Shoots' : 'Music Videos'}
                    </div>
                  </div>
                  <div
                    className="rounded-xl p-3.5"
                    style={{
                      backgroundColor: '#121110',
                      border: '1px solid rgba(245, 237, 216, 0.1)',
                    }}
                  >
                    <div className="text-xl font-black text-[var(--cream)]">
                      {isFilms ? '17' : '1.1M+'}
                    </div>
                    <div className="font-mono-tab text-[9px] uppercase tracking-[0.14em] text-[var(--faint)] mt-0.5">
                      {isFilms ? 'Services' : 'Top Song'}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry(
                    isFilms ? 'Films & Production Enquiry' : 'Music Video Enquiry'
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: 'var(--ink)',
                }}
              >
                Open Enquiry Form
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vivid High-Contrast Live-Theme-Reactive Horizontal Marquee Band */}
      <div className="kfp-marquee-band" aria-hidden="true">
        <div className="kfp-marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (phrase, idx) => {
              const variant =
                idx % 3 === 0
                  ? 'is-cream'
                  : idx % 3 === 1
                    ? 'is-accent'
                    : 'is-outline';
              return (
                <span key={`${phrase}-${idx}`} className="kfp-marquee-item">
                  <span className={`kfp-marquee-word ${variant}`}>
                    {phrase}
                  </span>
                  <span className="kfp-marquee-star">✦</span>
                </span>
              );
            }
          )}
        </div>
      </div>

      {/* Bottom Legal Bar + Back to Top */}
      <div className="kfp-edge py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-xs text-[var(--muted)]">
          © 2026 Kishore Film Productions · Born from Legacy. Driven by Vision.
          Defined by Cinema.
        </p>

        <button
          type="button"
          onClick={() => scrollTo(isFilms ? '#films-top' : '#top')}
          className="inline-flex items-center gap-2 font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--cream)] hover:text-[var(--acc)] transition-colors cursor-pointer"
        >
          Back to Top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
