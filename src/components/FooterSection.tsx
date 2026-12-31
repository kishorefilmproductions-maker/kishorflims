import React, { useState } from 'react';
import { ArrowRight, ArrowUp, MapPin } from 'lucide-react';
import {
  MEDIA_ASSETS,
  MARQUEE_ITEMS,
  NAV_ITEMS,
  SEEN_ON_PLATFORMS,
  SOCIAL_LINKS,
} from '../data/kfpData';
import { KfCrownMark } from './KfPrimitives';

interface FooterSectionProps {
  onOpenEnquiry: (preselect?: string) => void;
  onToast: (msg: string) => void;
}

export function FooterSection({ onOpenEnquiry, onToast }: FooterSectionProps) {
  const [email, setEmail] = useState('');

  const handleQuickConnect = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      onToast('Please enter a valid email address to connect.');
      return;
    }
    onToast(`Demo noted for ${cleaned} — official desk email to be connected.`);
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
      style={{ backgroundColor: 'var(--well)', color: 'var(--cream)' }}
    >
      {/* Drifting Dark Monochrome Cover Spotlight */}
      {MEDIA_ASSETS.heroCover && (
        <div
          aria-hidden="true"
          className="kfp-foot-drift pointer-events-none absolute inset-0 opacity-[0.12] bg-cover bg-center grayscale"
          style={{
            backgroundImage: `url(${MEDIA_ASSETS.heroCover})`,
            maskImage:
              'radial-gradient(ellipse 68% 68% at 50% 42%, black 20%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 68% at 50% 42%, black 20%, transparent 80%)',
          }}
        />
      )}

      {/* Massive Faint CINEMA Watermark */}
      <div
        aria-hidden="true"
        className="kfp-ghost pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 text-[clamp(5.5rem,19vw,17rem)] tracking-[0.06em] whitespace-nowrap opacity-65"
      >
        CINEMA
      </div>

      <div className="kfp-edge relative z-10">
        {/* Main Asymmetric Footer Grid: Left H2 + Form + 3 Cols | Right Business Enquiries Card */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16"
          style={{ borderBottom: '1px solid var(--line)' }}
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
                  08 · Contact &amp; Collaborations
                </span>
              </div>
              <h2 className="mb-8">
                <span className="block kfp-h-thin text-[clamp(2.3rem,5.2vw,4.5rem)]">
                  Let&apos;s Create
                </span>
                <span className="block kfp-h-black text-[clamp(2.55rem,5.8vw,5rem)]">
                  Cinema<span style={{ color: 'var(--acc)' }}>.</span>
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
                <label htmlFor="kfp-quick-email" className="sr-only">
                  Your email
                </label>
                <input
                  id="kfp-quick-email"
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
                  Explore
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {NAV_ITEMS.slice(0, 6).map((item) => (
                    <li key={item.num}>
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
                </ul>
              </div>

              <div>
                <h3 className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--faint)] mb-4">
                  Platforms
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
                <div className="flex flex-wrap gap-3 font-mono-tab text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--faint)]">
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
                  Contact
                </h3>
                <div className="space-y-3 text-sm text-[var(--muted)]">
                  <div className="flex items-start gap-2">
                    <MapPin
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--acc)' }}
                    />
                    <span>Mumbai, Maharashtra, India</span>
                  </div>
                  <div>
                    <div className="font-mono-tab text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
                      Studio Email
                    </div>
                    <div className="font-semibold text-[var(--cream)] mt-0.5">
                      To be provided
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tab text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
                      Phone / WhatsApp
                    </div>
                    <div className="font-semibold text-[var(--cream)] mt-0.5">
                      To be provided
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tab text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
                      Office Address
                    </div>
                    <div className="font-semibold text-[var(--cream)] mt-0.5">
                      To be provided
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: #1b1a18 Rounded BUSINESS ENQUIRIES Card */}
          <div className="lg:col-span-4 lg:mt-6">
            <div className="kfp-card rounded-[16px] p-7 sm:p-8 flex flex-col justify-between gap-7">
              <div>
                <div
                  className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-2.5"
                  style={{ color: 'var(--acc)' }}
                >
                  Business Enquiries
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--cream)] leading-tight mb-3">
                  Start Your Next Production
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed mb-6">
                  Booking music videos, brand films, OTT originals, television
                  shows, feature co-productions, and celebrity coordination out
                  of Mumbai.
                </p>

                {/* Highlight Stats inside Card */}
                <div
                  className="grid grid-cols-2 gap-3 pt-5"
                  style={{ borderTop: '1px solid var(--line)' }}
                >
                  <div className="kfp-card-well rounded-xl p-3.5">
                    <div className="text-xl font-black text-[var(--cream)]">
                      200+
                    </div>
                    <div className="font-mono-tab text-[9px] uppercase tracking-[0.14em] text-[var(--faint)] mt-0.5">
                      Ad Shoots
                    </div>
                  </div>
                  <div className="kfp-card-well rounded-xl p-3.5">
                    <div className="text-xl font-black text-[var(--cream)]">
                      55+
                    </div>
                    <div className="font-mono-tab text-[9px] uppercase tracking-[0.14em] text-[var(--faint)] mt-0.5">
                      Music Videos
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Business Enquiry')}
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

      {/* Full-Width Continuous Horizontal Marquee Ticker */}
      <div
        className="relative overflow-hidden py-4 select-none"
        style={{
          backgroundColor: 'var(--bg)',
          borderBottom: '1px solid var(--line)',
        }}
        aria-hidden="true"
      >
        <div className="kfp-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((phrase, idx) => (
            <span
              key={idx}
              className="font-mono-tab text-[11px] font-bold tracking-[0.22em] uppercase text-[var(--muted)] whitespace-nowrap flex items-center"
            >
              <span>{phrase}</span>
              <span className="mx-7 text-xs" style={{ color: 'var(--acc)' }}>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Legal Bar + Back to Top */}
      <div className="kfp-edge py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-xs text-[var(--faint)]">
          © 2026 Kishore Film Productions · Born from Legacy. Driven by Vision.
          Defined by Cinema.
        </p>

        <button
          type="button"
          onClick={() => scrollTo('#top')}
          className="inline-flex items-center gap-2 font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--cream)] hover:text-[var(--acc)] transition-colors cursor-pointer"
        >
          Back to Top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
