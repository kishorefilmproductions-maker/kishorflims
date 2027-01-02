import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { KfCrownMark } from './KfPrimitives';

export type FooterRoute =
  | 'home'
  | 'films-production'
  | 'about'
  | 'awards-gallery'
  | 'contact';

interface FooterSectionProps {
  mode?: 'music' | 'films' | 'about' | 'awards' | 'contact';
  pageKey?: FooterRoute;
  onOpenEnquiry: (preselect?: string) => void;
  onSwitchRoute?: (next: FooterRoute) => void;
  onToast: (msg: string) => void;
}

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@kishorefilmproductions';

const MARQUEE_PHRASES = [
  'PYAAR DI DRIFT · 1.1M VIEWS',
  'AAKHRI HADD · 369K',
  'FIRDOUS · FEATURE FILM',
  'TERE MERE DARMIYAAN · ZEE MUSIC',
  '200+ AD SHOOTS',
  '55+ MUSIC VIDEOS',
  'DADASAHEB PHALKE AWARD 2022 & 2023',
  'LOT 2025',
  'MUMBAI, INDIA',
];

const EXPLORE_ITEMS: { label: string; route: FooterRoute; hash: string }[] = [
  { label: 'Music', route: 'home', hash: '#/' },
  { label: 'Films', route: 'films-production', hash: '#/films-production' },
  { label: 'About', route: 'about', hash: '#/about' },
  { label: 'Awards', route: 'awards-gallery', hash: '#/awards-gallery' },
  { label: 'Contact', route: 'contact', hash: '#/contact' },
];

const PLATFORM_ITEMS: { label: string; url?: string; note?: string }[] = [
  { label: 'YouTube ↗', url: YOUTUBE_CHANNEL_URL },
  { label: 'Zee Music', note: 'Official music label collaborator' },
  { label: 'Netflix', note: 'OTT & streaming ecosystem' },
  { label: 'Prime Video', note: 'OTT & streaming ecosystem' },
  { label: 'ZEE5', note: 'OTT & streaming ecosystem' },
];

const SNAPSHOT_STATS = [
  { value: '2017', label: 'EST.' },
  { value: '200+', label: 'ADS' },
  { value: '55+', label: 'SONGS' },
  { value: '13K', label: 'YT' },
];

const SOCIAL_ITEMS: { label: string; url?: string; note?: string }[] = [
  { label: 'INSTAGRAM', note: '@kishorefilmproductions' },
  { label: 'YOUTUBE', url: YOUTUBE_CHANNEL_URL },
  { label: 'FACEBOOK', note: 'Kishore Film Productions' },
  { label: 'LINKEDIN', note: 'Kishore Film Productions' },
];

const MODE_TO_ROUTE: Record<
  'music' | 'films' | 'about' | 'awards' | 'contact',
  FooterRoute
> = {
  music: 'home',
  films: 'films-production',
  about: 'about',
  awards: 'awards-gallery',
  contact: 'contact',
};

const FOOTER_COPY: Record<
  FooterRoute,
  {
    thin: string;
    black: string;
    sub: string;
    word: string;
    cardTitle: string;
  }
> = {
  home: {
    thin: "LET'S CREATE",
    black: 'MUSIC.',
    sub: 'Soulful melodies, visual stories & label releases from Mumbai.',
    word: 'SOUNDS',
    cardTitle: '55+ Music Videos · Zee Music',
  },
  'films-production': {
    thin: "LET'S CREATE",
    black: 'CINEMA.',
    sub: 'Feature films, mythological TV, OTT & 200+ commercial shoots.',
    word: 'CINEMA',
    cardTitle: 'Films, TV, OTT & Brand Campaigns',
  },
  about: {
    thin: 'BUILT ON',
    black: 'LEGACY.',
    sub: 'Honouring a father’s name through storytelling since December 2017.',
    word: 'LEGACY',
    cardTitle: 'Est. Dec 2017 · Karishma & Akshat',
  },
  'awards-gallery': {
    thin: 'CRAFTED FOR',
    black: 'GLORY.',
    sub: 'Recognised across national honours, ceremonies & industry press.',
    word: 'HONOUR',
    cardTitle: 'Phalke 2022–23 · LOT 2025',
  },
  contact: {
    thin: 'START A',
    black: 'STORY.',
    sub: 'Open for films, music videos, brand campaigns & partnerships.',
    word: 'CREATE',
    cardTitle: 'Mumbai HQ · Pan-India Units',
  },
};

const EMAIL_RE = /.+@.+\..+/;

export function FooterSection({
  mode,
  pageKey,
  onOpenEnquiry,
  onSwitchRoute,
  onToast,
}: FooterSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const activeKey: FooterRoute = pageKey ?? (mode ? MODE_TO_ROUTE[mode] : 'home');
  const copy = FOOTER_COPY[activeKey];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const half = 230 * (rect.width >= 1100 ? rect.width / 1440 : 1);
    el.classList.add('is-following');
    el.style.setProperty(
      '--spot',
      `${Math.round(e.clientX - rect.left - half)}px ${Math.round(e.clientY - rect.top - half)}px`
    );
  };

  const handleMouseLeave = () => {
    const el = footerRef.current;
    if (!el) return;
    el.classList.remove('is-following');
    el.style.removeProperty('--spot');
  };

  const handleRoute = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    route: FooterRoute,
    hash: string
  ) => {
    if (onSwitchRoute) {
      e.preventDefault();
      onSwitchRoute(route);
    } else {
      window.location.hash = hash;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!EMAIL_RE.test(cleaned)) {
      setInvalid(true);
      setEmail('');
      inputRef.current?.focus();
      return;
    }
    setInvalid(false);
    setSubscribedEmail(cleaned);
    setEmail('');
    onToast('Subscribed to Kishore Film Productions updates.');
  };

  const handleUndo = () => {
    setSubscribedEmail(null);
    setInvalid(false);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnquire = () => {
    if (onSwitchRoute) {
      onSwitchRoute('contact');
    } else {
      onOpenEnquiry('Studio Enquiry');
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="kfp-footer"
    >
      {/* 3-Layer Drifting & Cursor-Tracking Torch Watermark (strict DOM order) */}
      <div className="kfp-footer__word" aria-hidden="true">
        {copy.word}
      </div>
      <div className="kfp-footer__glow" aria-hidden="true" />
      <div className="kfp-footer__fill" aria-hidden="true">
        <div className="kfp-footer__word kfp-footer__word--lit">{copy.word}</div>
      </div>

      {/* Left Intro Block */}
      <div className="kfp-footer__intro">
        <a
          href="#/"
          onClick={(e) => handleRoute(e, 'home', '#/')}
          className="kfp-footer__brand"
          aria-label="Kishore Film Productions — Home"
        >
          <KfCrownMark className="kfp-footer__crest" />
          <span className="kfp-footer__brand-text">
            <span className="kfp-footer__brand-top">KISHORE FILM</span>
            <span className="kfp-footer__brand-bot">PRODUCTIONS</span>
          </span>
        </a>

        <h2 className="kfp-footer__h2">
          <span className="kfp-footer__h2-thin">{copy.thin}</span>
          <span className="kfp-footer__h2-black">{copy.black}</span>
        </h2>

        <p className="kfp-footer__sub">{copy.sub}</p>

        {subscribedEmail ? (
          <div className="kfp-subscribe is-confirmed" role="status" aria-live="polite">
            <span className="kfp-subscribe__ok">
              <Check className="w-4 h-4 shrink-0 stroke-[2.6]" />
              <span className="truncate">Subscribed · {subscribedEmail}</span>
            </span>
            <button
              type="button"
              onClick={handleUndo}
              className="kfp-subscribe__undo"
            >
              UNDO
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`kfp-subscribe ${invalid ? 'is-invalid' : ''}`}
          >
            <label htmlFor="kfp-footer-email" className="sr-only">
              Email address
            </label>
            <input
              ref={inputRef}
              id="kfp-footer-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (invalid) setInvalid(false);
              }}
              placeholder={invalid ? 'Enter a valid email' : 'your@email.com'}
              className="kfp-subscribe__input"
              autoComplete="email"
            />
            <button type="submit" className="kfp-subscribe__btn">
              SUBSCRIBE
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </form>
        )}
      </div>

      {/* Right Upper Link Grid */}
      <div className="kfp-footer__cols">
        <div>
          <h3 className="kfp-footer__col-head">EXPLORE</h3>
          <ul className="kfp-footer__list">
            {EXPLORE_ITEMS.map((item) => (
              <li key={item.route}>
                <a
                  href={item.hash}
                  onClick={(e) => handleRoute(e, item.route, item.hash)}
                  className="kfp-footer__link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="kfp-footer__col-head">PLATFORMS</h3>
          <ul className="kfp-footer__list">
            {PLATFORM_ITEMS.map((item) => (
              <li key={item.label}>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kfp-footer__link"
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onToast(`${item.label}: ${item.note ?? 'Official Partner'}`)
                    }
                    className="kfp-footer__link"
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="kfp-footer__studio-col">
          <h3 className="kfp-footer__col-head">STUDIO</h3>
          <div className="kfp-footer__studio-items">
            <div>
              <div className="kfp-footer__studio-lbl">Location</div>
              <div className="kfp-footer__studio-val">Mumbai, India</div>
            </div>
            <div>
              <div className="kfp-footer__studio-lbl">Established</div>
              <div className="kfp-footer__studio-val">December 2017</div>
            </div>
            <div>
              <div className="kfp-footer__studio-lbl">Enquiries</div>
              <a
                href="#/contact"
                onClick={(e) => handleRoute(e, 'contact', '#/contact')}
                className="kfp-footer__studio-cta"
              >
                Write to us →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Lower Studio Snapshot Card */}
      <div className="kfp-footer__card">
        <div className="kfp-footer__card-head">
          <div className="min-w-0">
            <div className="kfp-footer__col-head kfp-footer__card-eyebrow">
              STUDIO SNAPSHOT
            </div>
            <div className="kfp-footer__card-title">{copy.cardTitle}</div>
          </div>
          <button
            type="button"
            onClick={handleEnquire}
            className="kfp-footer__enquire"
          >
            ENQUIRE
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>

        <div className="kfp-footer__stats">
          {SNAPSHOT_STATS.map((st) => (
            <div key={st.label} className="kfp-footer__stat">
              <div className="kfp-footer__stat-val">{st.value}</div>
              <div className="kfp-footer__stat-lbl">{st.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Bleed Solid Accent Marquee Strip (continuous, no pause on hover) */}
      <div className="kfp-footer__band" aria-hidden="true">
        <div className="kfp-footer__marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="kfp-footer__marquee-group">
              {MARQUEE_PHRASES.map((phrase, idx) => (
                <span key={`${dup}-${idx}`} className="kfp-footer__marquee-item">
                  <span>{phrase}</span>
                  <span className="kfp-footer__marquee-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal / Meta Bar */}
      <div className="kfp-footer__bottom">
        <div className="kfp-footer__copy">
          © 2027 Kishore Film Productions. All rights reserved.
        </div>

        <div className="kfp-footer__socials">
          {SOCIAL_ITEMS.map((s) =>
            s.url ? (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="kfp-footer__social"
              >
                {s.label}
              </a>
            ) : (
              <button
                key={s.label}
                type="button"
                onClick={() => onToast(`${s.label}: ${s.note ?? 'Official handle'}`)}
                className="kfp-footer__social"
              >
                {s.label}
              </button>
            )
          )}
        </div>

        <div className="kfp-footer__meta-right">
          <a
            href="#/about"
            onClick={(e) => handleRoute(e, 'about', '#/about')}
            className="kfp-footer__meta-link"
          >
            About
          </a>
          <a
            href="#/contact"
            onClick={(e) => handleRoute(e, 'contact', '#/contact')}
            className="kfp-footer__meta-link"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="kfp-footer__top-btn"
          >
            BACK TO TOP
            <ArrowUp className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </footer>
  );
}
