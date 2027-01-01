import React, { useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import { FooterSection } from '../components/FooterSection';
import { Reveal } from '../components/KfPrimitives';

export type AppRoute = 'home' | 'films-production' | 'about' | 'awards-gallery' | 'contact';

interface ContactPageProps {
  onNavigateRoute: (next: AppRoute) => void;
  onOpenEnquiry: (preselect?: string) => void;
  onToast: (msg: string) => void;
}

type TopicId = 'film' | 'music' | 'brands' | 'invest' | 'talent' | 'press';

interface RoutingOption {
  id: TopicId;
  num: string;
  eyebrow: string;
  pill: string;
  title: string;
  desc: string;
  placeholder: string;
}

const ROUTING_OPTIONS: RoutingOption[] = [
  {
    id: 'film',
    num: '01',
    eyebrow: 'CINEMA',
    pill: 'FILM',
    title: 'Film & OTT',
    desc: 'Feature films, series & mythological TV',
    placeholder: 'Tell us about your script, format, timeline, or production brief...',
  },
  {
    id: 'music',
    num: '02',
    eyebrow: 'MUSIC',
    pill: 'MUSIC',
    title: 'Music Videos',
    desc: '55+ catalogue & Zee Music releases',
    placeholder: 'Share the track concept, artist details, shoot window, or release plan...',
  },
  {
    id: 'brands',
    num: '03',
    eyebrow: 'BRANDS',
    pill: 'BRANDS',
    title: 'Commercials & Ads',
    desc: '200+ ad shoots & brand films',
    placeholder: 'Share your campaign objective, deliverables, locations, and target air date...',
  },
  {
    id: 'invest',
    num: '04',
    eyebrow: 'CAPITAL',
    pill: 'INVEST',
    title: 'Investors',
    desc: 'Co-production & film financing',
    placeholder: 'Share your area of interest across our upcoming feature, OTT, or music slate...',
  },
  {
    id: 'talent',
    num: '05',
    eyebrow: 'TALENT',
    pill: 'TALENT',
    title: 'Artists & Crew',
    desc: 'Actors, directors, writers & submissions',
    placeholder: 'Introduce your craft, credits, availability, and how you would like to collaborate...',
  },
  {
    id: 'press',
    num: '06',
    eyebrow: 'PRESS',
    pill: 'PRESS',
    title: 'Media & Awards',
    desc: 'Interviews, features & partnerships',
    placeholder: 'Share publication details, event dates, interview angles, or partnership notes...',
  },
];

interface ReceiptSnapshot {
  refCode: string;
  topicLabel: string;
  name: string;
  email: string;
  subject: string;
  extraLabel?: string;
  extraValue?: string;
  message: string;
}

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@kishorefilmproductions';

const SOCIAL_ROWS = [
  {
    name: 'YouTube',
    note: 'Top music videos, teasers & full releases',
    handle: '@kishorefilmproductions · 13K ↗',
    url: YOUTUBE_CHANNEL_URL,
  },
  {
    name: 'Instagram',
    note: 'Behind the scenes, reels & announcements',
    handle: 'OFFICIAL PROFILE ↗',
    status: 'Instagram · @kishorefilmproductions',
  },
  {
    name: 'Facebook',
    note: 'Production updates & media highlights',
    handle: 'OFFICIAL PAGE ↗',
    status: 'Facebook · Kishore Film Productions',
  },
  {
    name: 'LinkedIn',
    note: 'Business partnerships & studio updates',
    handle: 'OFFICIAL PROFILE ↗',
    status: 'LinkedIn · Kishore Film Productions',
  },
];

export function ContactPage({
  onNavigateRoute,
  onOpenEnquiry,
  onToast,
}: ContactPageProps) {
  const [topic, setTopic] = useState<TopicId>('film');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [company, setCompany] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
    form?: string;
  }>({});
  const [receipt, setReceipt] = useState<ReceiptSnapshot | null>(null);

  const [updatesEmail, setUpdatesEmail] = useState('');
  const [updatesError, setUpdatesError] = useState<string | null>(null);
  const [updatesDone, setUpdatesDone] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const activeOption = useMemo(
    () => ROUTING_OPTIONS.find((o) => o.id === topic) ?? ROUTING_OPTIONS[0],
    [topic]
  );

  const showCompanyField = topic === 'brands' || topic === 'invest';
  const showPortfolioField = topic === 'talent';
  const showExtraField = showCompanyField || showPortfolioField;

  const scrollToWrite = (nextTopic?: TopicId, shouldFocusName = false) => {
    if (nextTopic) {
      setTopic(nextTopic);
      setReceipt(null);
    }
    const el = document.getElementById('write');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (shouldFocusName) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 420);
    }
  };

  const handleSelectTopic = (next: TopicId) => {
    setTopic(next);
    if (receipt) {
      setReceipt(null);
    }
  };

  const isValidEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please add a short message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      nextErrors.form = 'Please check the highlighted fields before sending.';
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const codeSuffix = String(Date.now()).slice(-5);
    const extraLabel = showCompanyField
      ? 'Company / Brand'
      : showPortfolioField
        ? 'Showreel / Portfolio'
        : undefined;
    const extraValue = showCompanyField
      ? company.trim()
      : showPortfolioField
        ? portfolioUrl.trim()
        : undefined;

    setReceipt({
      refCode: `KFP-${activeOption.pill}-${codeSuffix}`,
      topicLabel: `${activeOption.title} (${activeOption.pill})`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || `${activeOption.title} Enquiry`,
      extraLabel: extraValue ? extraLabel : undefined,
      extraValue: extraValue || undefined,
      message: message.trim(),
    });
    onToast(`Enquiry prepared for ${activeOption.title}.`);
  };

  const handleResetForm = () => {
    setReceipt(null);
    setName('');
    setEmail('');
    setSubject('');
    setCompany('');
    setPortfolioUrl('');
    setMessage('');
    setErrors({});
    window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 80);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = updatesEmail.trim();
    if (!cleaned || !isValidEmail(cleaned)) {
      setUpdatesError('Please enter a valid email address.');
      return;
    }
    setUpdatesError(null);
    setUpdatesDone(true);
    setUpdatesEmail('');
    onToast('Subscribed to Kishore Film Productions studio updates.');
  };

  return (
    <main className="ct-page">
      {/* =========================================
          PAGE HEADER (.ct-pagehead)
          ========================================= */}
      <section id="contact-top" className="ct-pagehead">
        <div aria-hidden="true" className="ct-pagehead__watermark">
          CONTACT
        </div>

        <div className="kfp-edge w-full relative z-10 flex flex-col justify-between flex-1">
          <div className="ct-breadcrumb">
            <button
              type="button"
              onClick={() => onNavigateRoute('home')}
              className="hover:text-[var(--acc)] transition-colors cursor-pointer"
            >
              HOME
            </button>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--acc)' }}>CONTACT</span>
          </div>

          <div className="ct-pagehead__row">
            <div className="ct-pagehead__title-wrap">
              <span aria-hidden="true" className="ct-pagehead__rule" />
              <h1>
                <span className="ct-pagehead__thin">Say</span>
                <span className="ct-pagehead__black">Hello.</span>
              </h1>
            </div>

            <div className="ct-pagehead__aside">
              <button
                type="button"
                onClick={() => scrollToWrite(undefined, true)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.16em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: 'var(--ink)',
                }}
              >
                WRITE TO US
                <ArrowDown className="w-4 h-4" />
              </button>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                Mumbai-based production house open to films, music videos, brand
                campaigns, OTT &amp; partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 01 · #who — 6-Column Routing Card Grid
          ========================================= */}
      <section id="who" className="ct-section">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">01 — WHO DO YOU NEED?</div>
            <h2 className="ct-h2">
              <span className="ct-h2__thin">Who do you</span>
              <span className="ct-h2__black">need?</span>
            </h2>
          </Reveal>

          <Reveal>
            <div
              className="ct-routing-grid"
              role="group"
              aria-label="Choose enquiry department"
            >
              {ROUTING_OPTIONS.map((opt) => {
                const active = topic === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectTopic(opt.id)}
                    className={`ct-route-card ${active ? 'is-active' : ''}`}
                  >
                    <div>
                      <div className="ct-route-card__top">
                        <span>{opt.num}</span>
                        <span>{opt.eyebrow}</span>
                      </div>
                      <h3 className="ct-route-card__title mt-7">{opt.title}</h3>
                      <p className="ct-route-card__desc">{opt.desc}</p>
                    </div>
                    <span className="ct-route-card__arrow">
                      {active ? 'SELECTED' : 'SELECT'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 02 · #write — Two-Way Synced Form + Quick Links
          ========================================= */}
      <section id="write" className="ct-section ct-section--well">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">02 — WRITE TO US</div>
            <h2 className="ct-h2">
              <span className="ct-h2__thin">Start the</span>
              <span className="ct-h2__black">brief.</span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="ct-write-grid">
              {/* LEFT: Form Card or Receipt Confirmation */}
              {receipt ? (
                <div className="ct-receipt" role="status" aria-live="polite">
                  <div className="flex items-start gap-4">
                    <span
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--acc)',
                        color: '#121110',
                      }}
                    >
                      <Check className="w-6 h-6 stroke-[2.5]" />
                    </span>
                    <div>
                      <div
                        className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase mb-1.5"
                        style={{ color: 'var(--acc)' }}
                      >
                        Message Recorded · {receipt.refCode}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--cream)]">
                        Thank you, {receipt.name}.
                      </h3>
                      <p className="text-sm text-[var(--muted)] mt-1.5 leading-relaxed">
                        Your brief has been logged for our{' '}
                        <strong className="text-[var(--cream)]">
                          {activeOption.title}
                        </strong>{' '}
                        desk in Mumbai.
                      </p>
                    </div>
                  </div>

                  <div className="ct-receipt__meta">
                    <div>
                      <div className="ct-receipt__label">Department</div>
                      <div className="ct-receipt__val">{receipt.topicLabel}</div>
                    </div>
                    <div>
                      <div className="ct-receipt__label">Reply Email</div>
                      <div className="ct-receipt__val">{receipt.email}</div>
                    </div>
                    <div>
                      <div className="ct-receipt__label">Subject</div>
                      <div className="ct-receipt__val">{receipt.subject}</div>
                    </div>
                    {receipt.extraLabel && receipt.extraValue && (
                      <div>
                        <div className="ct-receipt__label">{receipt.extraLabel}</div>
                        <div className="ct-receipt__val">{receipt.extraValue}</div>
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <div className="ct-receipt__label">Message Summary</div>
                      <div className="ct-receipt__val font-normal text-[var(--muted)] leading-relaxed">
                        {receipt.message}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="ct-submit-btn"
                    >
                      Send Another Message
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('films-production')}
                      className="inline-flex items-center gap-2 px-6 h-[58px] rounded-full text-xs font-bold tracking-[0.16em] uppercase text-[var(--cream)] border border-[rgba(245,237,216,0.18)] hover:border-[var(--acc)] hover:text-[var(--acc)] transition-colors cursor-pointer"
                    >
                      Explore Films
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="ct-form-card"
                  aria-label="Send an enquiry to Kishore Film Productions"
                >
                  {/* Radio Pill Chips synced with Section 01 */}
                  <div className="ct-field-label">
                    <span>TO</span>
                    <span className="ct-field-dot" aria-hidden="true" />
                  </div>
                  <div
                    className="ct-pills"
                    role="radiogroup"
                    aria-label="Select enquiry topic"
                  >
                    {ROUTING_OPTIONS.map((opt) => {
                      const active = topic === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleSelectTopic(opt.id)}
                          className={`ct-pill ${active ? 'is-active' : ''}`}
                        >
                          {opt.pill}
                        </button>
                      );
                    })}
                  </div>

                  {/* 2-Column Input Grid */}
                  <div className="ct-input-grid">
                    <div>
                      <label htmlFor="ct-name" className="ct-field-label">
                        <span>NAME</span>
                        <span className="ct-field-dot" aria-hidden="true" />
                      </label>
                      <input
                        ref={nameInputRef}
                        id="ct-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Your full name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        className={`ct-input ${errors.name ? 'is-invalid' : ''}`}
                      />
                      {errors.name && <p className="ct-err">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="ct-email" className="ct-field-label">
                        <span>EMAIL</span>
                        <span className="ct-field-dot" aria-hidden="true" />
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="Your email address"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        className={`ct-input ${errors.email ? 'is-invalid' : ''}`}
                      />
                      {errors.email && <p className="ct-err">{errors.email}</p>}
                    </div>

                    <div className={showExtraField ? '' : 'ct-span-2'}>
                      <label htmlFor="ct-subject" className="ct-field-label">
                        <span>SUBJECT</span>
                      </label>
                      <input
                        id="ct-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder={`${activeOption.title} brief`}
                        className="ct-input"
                      />
                    </div>

                    {/* Conditional contextual field (BRANDS / INVEST / TALENT) */}
                    {showExtraField && (
                      <div className="ct-cond-wrap is-open">
                        <div className="ct-cond-inner">
                          {showCompanyField ? (
                            <>
                              <label
                                htmlFor="ct-company"
                                className="ct-field-label"
                              >
                                <span>COMPANY / BRAND</span>
                              </label>
                              <input
                                id="ct-company"
                                type="text"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                placeholder="Brand, agency, or organisation"
                                className="ct-input"
                              />
                            </>
                          ) : (
                            <>
                              <label
                                htmlFor="ct-portfolio"
                                className="ct-field-label"
                              >
                                <span>SHOWREEL / PORTFOLIO LINK</span>
                              </label>
                              <input
                                id="ct-portfolio"
                                type="url"
                                value={portfolioUrl}
                                onChange={(e) => setPortfolioUrl(e.target.value)}
                                placeholder="https://..."
                                className="ct-input"
                              />
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="ct-span-2">
                      <label htmlFor="ct-message" className="ct-field-label">
                        <span>MESSAGE</span>
                        <span className="ct-field-dot" aria-hidden="true" />
                      </label>
                      <textarea
                        id="ct-message"
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({
                              ...prev,
                              message: undefined,
                            }));
                          }
                        }}
                        placeholder={activeOption.placeholder}
                        aria-invalid={Boolean(errors.message)}
                        className={`ct-textarea ${
                          errors.message ? 'is-invalid' : ''
                        }`}
                      />
                      {errors.message && (
                        <p className="ct-err">{errors.message}</p>
                      )}
                    </div>
                  </div>

                  {errors.form && (
                    <p
                      className="mt-4 text-sm font-medium"
                      style={{ color: '#e0675a' }}
                      role="alert"
                    >
                      {errors.form}
                    </p>
                  )}

                  <div className="ct-submit-row">
                    <button type="submit" className="ct-submit-btn">
                      SEND TO {activeOption.pill}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)]">
                      Routed to {activeOption.title}
                    </span>
                  </div>
                </form>
              )}

              {/* RIGHT: Explore First Quick Links */}
              <aside className="ct-quick-col" aria-label="Explore studio pages">
                <div
                  className="font-mono-tab text-[11px] font-bold tracking-[0.26em] uppercase mb-1"
                  style={{ color: 'var(--acc)' }}
                >
                  EXPLORE FIRST
                </div>

                <div className="ct-quick-list">
                  <button
                    type="button"
                    onClick={() => onNavigateRoute('home')}
                    className="ct-quick-card"
                  >
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--faint)] mb-1">
                        Music Home
                      </div>
                      <div className="text-lg font-extrabold tracking-tight text-[var(--cream)]">
                        Top Songs &amp; Music Videos
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 ct-quick-card__arrow" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateRoute('films-production')}
                    className="ct-quick-card"
                  >
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--faint)] mb-1">
                        Films &amp; Production
                      </div>
                      <div className="text-lg font-extrabold tracking-tight text-[var(--cream)]">
                        Clapperboard &amp; All 17 Services
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 ct-quick-card__arrow" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateRoute('about')}
                    className="ct-quick-card"
                  >
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--faint)] mb-1">
                        About Us
                      </div>
                      <div className="text-lg font-extrabold tracking-tight text-[var(--cream)]">
                        Our Story, Founders &amp; Honours
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 ct-quick-card__arrow" />
                  </button>

                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-quick-card"
                  >
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--faint)] mb-1">
                        @kishorefilmproductions · 13K
                      </div>
                      <div className="text-lg font-extrabold tracking-tight text-[var(--cream)]">
                        Official YouTube Channel
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 ct-quick-card__arrow" />
                  </a>
                </div>
              </aside>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 03 · #find — Studio Location Cards
          ========================================= */}
      <section id="find" className="ct-section">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">03 — FIND US</div>
            <h2 className="ct-h2">
              <span className="ct-h2__thin">Where we</span>
              <span className="ct-h2__black">work.</span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="ct-find-grid">
              <article className="ct-loc-card">
                <div className="ct-loc-map" aria-hidden="true">
                  <span className="ct-loc-pin" />
                  <span className="ct-loc-tag">MAP · MUMBAI</span>
                </div>
                <div className="ct-loc-body">
                  <div>
                    <div
                      className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase"
                      style={{ color: 'var(--acc)' }}
                    >
                      HEADQUARTERS
                    </div>
                    <h3 className="ct-loc-title">Mumbai</h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      Mumbai, Maharashtra, India
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)]">
                      EST. DECEMBER 2017 · BY APPOINTMENT
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToWrite('film', true)}
                      className="inline-flex items-center gap-2 font-mono-tab text-[11px] font-bold tracking-[0.16em] uppercase hover:opacity-80 transition-opacity cursor-pointer"
                      style={{ color: 'var(--acc)' }}
                    >
                      Schedule a Conversation
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>

              <article className="ct-loc-card">
                <div
                  className="ct-loc-map ct-loc-map--alt"
                  aria-hidden="true"
                >
                  <span className="ct-loc-pin" />
                  <span className="ct-loc-tag">MAP · PAN-INDIA</span>
                </div>
                <div className="ct-loc-body">
                  <div>
                    <div
                      className="font-mono-tab text-[10px] font-bold tracking-[0.22em] uppercase"
                      style={{ color: 'var(--acc)' }}
                    >
                      PRODUCTION UNITS
                    </div>
                    <h3 className="ct-loc-title">On Location</h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      Kashmir · Mumbai · North India
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="font-mono-tab text-[10px] tracking-[0.18em] uppercase text-[var(--faint)]">
                      FEATURE, AD &amp; MUSIC VIDEO SHOOTS
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToWrite('brands', true)}
                      className="inline-flex items-center gap-2 font-mono-tab text-[11px] font-bold tracking-[0.16em] uppercase hover:opacity-80 transition-opacity cursor-pointer"
                      style={{ color: 'var(--acc)' }}
                    >
                      Plan a Production Unit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================
          SECTION 04 · #follow — Social Directory + Updates Bar
          ========================================= */}
      <section id="follow" className="ct-section ct-section--well">
        <div className="kfp-edge">
          <Reveal>
            <div className="kfp-section-eyebrow">04 — FOLLOW ALONG</div>
            <h2 className="ct-h2">
              <span className="ct-h2__thin">Stay on</span>
              <span className="ct-h2__black">reel.</span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="ct-social-list">
              {SOCIAL_ROWS.map((row) =>
                row.url ? (
                  <a
                    key={row.name}
                    href={row.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-social-row"
                  >
                    <span className="ct-social-name">{row.name}</span>
                    <span className="ct-social-note">{row.note}</span>
                    <span className="ct-social-handle">{row.handle}</span>
                  </a>
                ) : (
                  <button
                    key={row.name}
                    type="button"
                    onClick={() =>
                      onToast(
                        row.status
                          ? `${row.status} — official link shared on enquiry.`
                          : `${row.name} — Kishore Film Productions`
                      )
                    }
                    className="ct-social-row"
                  >
                    <span className="ct-social-name">{row.name}</span>
                    <span className="ct-social-note">{row.note}</span>
                    <span className="ct-social-handle">{row.handle}</span>
                  </button>
                )
              )}
            </div>
          </Reveal>

          {/* Updates Callout Bar */}
          <Reveal>
            <div className="ct-updates-bar">
              <div>
                <div
                  className="font-mono-tab text-[10px] font-bold tracking-[0.24em] uppercase mb-1.5"
                  style={{ color: 'var(--acc)' }}
                >
                  STUDIO UPDATES
                </div>
                <p className="text-[20px] font-extrabold tracking-tight text-[var(--cream)]">
                  New films, music &amp; releases first.
                </p>
              </div>

              {updatesDone ? (
                <div
                  className="inline-flex items-center gap-2.5 text-sm font-semibold"
                  style={{ color: 'var(--acc)' }}
                  role="status"
                  aria-live="polite"
                >
                  <Check className="w-4 h-4" />
                  <span>You are on the list for studio updates.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="ct-updates-form"
                  aria-label="Subscribe to studio updates"
                >
                  <div className="flex-1 min-w-0">
                    <label htmlFor="ct-updates-email" className="sr-only">
                      Email address for studio updates
                    </label>
                    <input
                      id="ct-updates-email"
                      type="email"
                      value={updatesEmail}
                      onChange={(e) => {
                        setUpdatesEmail(e.target.value);
                        if (updatesError) setUpdatesError(null);
                      }}
                      placeholder="Your email address"
                      aria-invalid={Boolean(updatesError)}
                      className={`ct-input ${updatesError ? 'is-invalid' : ''}`}
                    />
                    {updatesError && (
                      <p className="ct-err">{updatesError}</p>
                    )}
                  </div>
                  <button type="submit" className="ct-updates-btn">
                    SUBSCRIBE
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <FooterSection
        mode="contact"
        onOpenEnquiry={onOpenEnquiry}
        onSwitchRoute={onNavigateRoute}
        onToast={onToast}
      />
    </main>
  );
}
