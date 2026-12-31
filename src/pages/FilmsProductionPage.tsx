import { ArrowRight } from 'lucide-react';
import { PortfolioTab, SpotlightCard } from '../data/kfpData';
import { Cinema3DHero } from '../components/Cinema3DHero';
import { PortfolioDeckSection } from '../components/PortfolioDeckSection';
import { WhoWeAreSection } from '../components/WhoWeAreSection';
import { SpotlightAwardsSection } from '../components/SpotlightAwardsSection';
import { FooterSection } from '../components/FooterSection';
import { Reveal } from '../components/KfPrimitives';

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
  onWatchTab: (tab: PortfolioTab) => void;
  onOpenProfile: () => void;
  onEnquire: (subject?: string) => void;
  onSelectSpotlight: (card: SpotlightCard) => void;
  onDownloadProfile: () => void;
  onToast: (msg: string) => void;
}

export function FilmsProductionPage({
  onBackToMusic,
  onWatchTab,
  onOpenProfile,
  onEnquire,
  onSelectSpotlight,
  onDownloadProfile,
  onToast,
}: FilmsProductionPageProps) {
  const scrollToServices = () => {
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      {/* Hero: Interactive Hold-to-Open / Release-to-CLAP Film Clapperboard */}
      <Cinema3DHero
        onBackToMusic={onBackToMusic}
        onEnquire={onEnquire}
        onExploreServices={scrollToServices}
      />

      {/* Section 01 · FEATURED CINEMA (FIRDOUS, Mythological TV, 200+ Ads, OTT, Upcoming) */}
      <PortfolioDeckSection
        sectionNum="01"
        onWatchTab={onWatchTab}
        onEnquireTab={(subj) => onEnquire(subj)}
      />

      {/* Section 02 · WHO WE ARE (5-Chapter Year Ruler, Founders, Stats, Pillars) */}
      <WhoWeAreSection sectionNum="02" onOpenProfile={onOpenProfile} />

      {/* Section 03 · ALL 17 SERVICES (4-Pillar Full-Service Matrix) */}
      <section
        id="production-services"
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
                  03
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
                  All 17
                </span>
                <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                  Services<span style={{ color: 'var(--acc)' }}>.</span>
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
                            className="text-xs font-bold"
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

      {/* Section 04 · AWARDS & SPOTLIGHT (6-Card Shelf + Company Profile Deck) */}
      <SpotlightAwardsSection
        sectionNum="04"
        onSelectCard={onSelectSpotlight}
        onDownloadProfile={onDownloadProfile}
        onStartEnquiry={() => onEnquire('Films & Production Enquiry')}
      />

      <FooterSection
        mode="films"
        onOpenEnquiry={onEnquire}
        onSwitchRoute={(next) => {
          if (next === 'home') onBackToMusic();
        }}
        onToast={onToast}
      />
    </main>
  );
}
