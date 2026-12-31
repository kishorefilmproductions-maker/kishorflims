import { ArrowRight, Play } from 'lucide-react';
import { FILM_FRAMES, SpotlightCard } from '../data/kfpData';
import { Cinema3DHero } from '../components/Cinema3DHero';
import { MediaSlot, Reveal } from '../components/KfPrimitives';
import { SpotlightAwardsSection } from '../components/SpotlightAwardsSection';
import { FooterSection } from '../components/FooterSection';

const SERVICE_PILLARS = [
  {
    num: '01',
    title: 'Film, OTT & Television',
    kicker: 'Long-Form Storytelling',
    items: [
      'Feature Film Production',
      'Television Serials & Fiction',
      'Mythological & Historical Shows',
      'OTT Originals & Web Series',
    ],
  },
  {
    num: '02',
    title: 'Brand & Commercial',
    kicker: '200+ Shoots Delivered',
    items: [
      '200+ Commercial Ad Films',
      'Brand & Corporate Films',
      'Digital & Social Video Campaigns',
      'Promo & Launch Campaigns',
    ],
  },
  {
    num: '03',
    title: 'Creative & Development',
    kicker: 'Script To Screen',
    items: [
      'Creative Direction & Showrunning',
      'Script, Story & Screenplay Development',
      'Concept & Visualisation Decks',
      'Post-Production & DI Coordination',
    ],
  },
  {
    num: '04',
    title: 'Production & Execution',
    kicker: 'Mumbai & Pan-India',
    items: [
      'Line Production & Budgeting',
      'End-to-End Production Management',
      'Celebrity & Artist Coordination',
      'Location Scouting & Shoot Scheduling',
      'Equipment & Crew Packaging',
    ],
  },
];

interface FilmsProductionPageProps {
  onBackToMusic: () => void;
  onWatchFirdous: () => void;
  onEnquire: (subject?: string) => void;
  onSelectSpotlight: (card: SpotlightCard) => void;
  onDownloadProfile: () => void;
  onToast: (msg: string) => void;
}

export function FilmsProductionPage({
  onBackToMusic,
  onWatchFirdous,
  onEnquire,
  onSelectSpotlight,
  onDownloadProfile,
  onToast,
}: FilmsProductionPageProps) {
  const firdous = FILM_FRAMES[0];

  const scrollToServices = () => {
    const el = document.getElementById('firdous-spotlight');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* Full-Viewport Interactive 3D Cinema Diorama Hero */}
      <Cinema3DHero
        onBackToMusic={onBackToMusic}
        onEnquire={onEnquire}
        onExploreServices={scrollToServices}
      />

      {/* 1. Priority Feature Spotlight: FIRDOUS */}
      <section
        id="firdous-spotlight"
        className="relative py-20 sm:py-28 overflow-x-clip"
        style={{
          backgroundColor: 'var(--bg)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                  style={{ color: 'var(--acc)' }}
                >
                  01
                </span>
                <span
                  className="w-8 h-px"
                  style={{ backgroundColor: 'var(--acc)' }}
                  aria-hidden="true"
                />
                <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                  Priority Feature Film · Kashmir Valley
                </span>
              </div>
              <h2>
                <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                  Firdous
                </span>
                <span className="block kfp-h-black text-[clamp(2.2rem,4.6vw,4rem)]">
                  Whispers of Valley<span style={{ color: 'var(--acc)' }}>.</span>
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[var(--muted)] max-w-[46ch] leading-relaxed">
              Our flagship theatrical feature shot across Kashmir—honouring
              poetic visual storytelling with full-scale cinema craft.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="kfp-card rounded-[18px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[420px]">
                <MediaSlot
                  src={firdous.image}
                  alt={firdous.title}
                  slotCode={firdous.slotCode}
                  filter={firdous.filter}
                  className="w-full h-full lg:absolute lg:inset-0"
                  fallbackTitle={firdous.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/88 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[#f5edd8]">
                  <span className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase">
                    Anamorphic 4K · Feature Film
                  </span>
                  <span
                    className="font-mono-tab text-[10px] font-bold tracking-[0.18em] uppercase"
                    style={{ color: 'var(--acc)' }}
                  >
                    Priority Slate
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-7">
                <div>
                  <div
                    className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-3"
                    style={{ color: 'var(--acc)' }}
                  >
                    Featured Cast · Zoya Afroz &amp; Ali Saffudin
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--cream)] leading-tight mb-4">
                    {firdous.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-6">
                    {firdous.synopsis}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="kfp-card-well rounded-xl p-4">
                      <div className="font-mono-tab text-[9px] uppercase tracking-[0.16em] text-[var(--faint)]">
                        Lead Cast
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[var(--cream)] mt-1">
                        Zoya Afroz
                      </div>
                    </div>
                    <div className="kfp-card-well rounded-xl p-4">
                      <div className="font-mono-tab text-[9px] uppercase tracking-[0.16em] text-[var(--faint)]">
                        Co-Lead
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[var(--cream)] mt-1">
                        Ali Saffudin
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onWatchFirdous}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--acc)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Watch Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnquire('FIRDOUS — Feature Film Partnership')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase text-[var(--cream)] transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                    style={{ border: '1px solid var(--line-3)' }}
                  >
                    Enquire
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. 4-Pillar Full-Service Production Matrix (All 17 Verified Offerings) */}
      <section
        id="production-services"
        className="relative py-20 sm:py-28 overflow-x-clip"
        style={{
          backgroundColor: 'var(--well)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="kfp-edge">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                  style={{ color: 'var(--acc)' }}
                >
                  02
                </span>
                <span
                  className="w-8 h-px"
                  style={{ backgroundColor: 'var(--acc)' }}
                  aria-hidden="true"
                />
                <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                  End-to-End Capabilities · 17 Services
                </span>
              </div>
              <h2>
                <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                  Production
                </span>
                <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                  Matrix<span style={{ color: 'var(--acc)' }}>.</span>
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onEnquire('Full-Service Production Brief')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer self-start md:self-auto"
              style={{
                backgroundColor: 'var(--acc)',
                color: 'var(--ink)',
              }}
            >
              Request Deck
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.num} delay={i * 70}>
                <div className="kfp-card relative rounded-[16px] p-7 sm:p-9 h-full flex flex-col justify-between gap-6 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="kfp-ghost absolute top-3 right-5 text-[clamp(4rem,7vw,6.2rem)]"
                  >
                    {pillar.num}
                  </div>
                  <div className="relative z-10">
                    <div
                      className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                      style={{ color: 'var(--acc)' }}
                    >
                      {pillar.num} · {pillar.kicker}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[var(--cream)] mb-5">
                      {pillar.title}
                    </h3>
                    <ul className="space-y-2.5 text-sm text-[var(--muted)]">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="pb-2.5 flex items-center justify-between gap-3"
                          style={{ borderBottom: '1px solid var(--line)' }}
                        >
                          <span>{item}</span>
                          <span
                            aria-hidden="true"
                            className="text-xs opacity-50"
                            style={{ color: 'var(--acc)' }}
                          >
                            +
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnquire(pillar.title)}
                    className="relative z-10 inline-flex items-center gap-2 font-mono-tab text-[11px] font-bold tracking-[0.14em] uppercase hover:opacity-80 transition-opacity cursor-pointer self-start"
                    style={{ color: 'var(--acc)' }}
                  >
                    Discuss {pillar.title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Reused Awards & Spotlight Shelf + Footer */}
      <SpotlightAwardsSection
        onSelectCard={onSelectSpotlight}
        onDownloadProfile={onDownloadProfile}
        onStartEnquiry={() => onEnquire('Films & Production Enquiry')}
      />

      <FooterSection onOpenEnquiry={onEnquire} onToast={onToast} />
    </main>
  );
}
