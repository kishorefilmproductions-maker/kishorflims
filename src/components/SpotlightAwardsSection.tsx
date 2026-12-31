import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Award, FileText } from 'lucide-react';
import { SPOTLIGHT_CARDS, SpotlightCard } from '../data/kfpData';
import { MediaSlot, Reveal } from './KfPrimitives';

interface SpotlightAwardsSectionProps {
  onSelectCard: (card: SpotlightCard) => void;
  onDownloadProfile: () => void;
  onStartEnquiry: () => void;
}

export function SpotlightAwardsSection({
  onSelectCard,
  onDownloadProfile,
  onStartEnquiry,
}: SpotlightAwardsSectionProps) {
  const shelfRef = useRef<HTMLDivElement>(null);

  const scrollShelf = (dir: -1 | 1) => {
    const el = shelfRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.55);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="spotlight"
      className="relative py-20 sm:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--well)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="kfp-edge">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-mono-tab text-xs font-bold tracking-[0.2em]"
                style={{ color: 'var(--acc)' }}
              >
                06
              </span>
              <span
                className="w-8 h-px"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                Credibility &amp; Recognition
              </span>
            </div>
            <h2>
              <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                Awards &amp;
              </span>
              <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                Spotlight<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollShelf(-1)}
              aria-label="Scroll awards left"
              className="w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line-2)',
                color: 'var(--cream)',
              }}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollShelf(1)}
              aria-label="Scroll awards right"
              className="w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line-2)',
                color: 'var(--cream)',
              }}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        {/* 4-Card Visible Horizontal Shelf (6 total) */}
        <Reveal delay={80}>
          <div
            ref={shelfRef}
            className="kfp-scroll-x flex gap-5 overflow-x-auto snap-x snap-mandatory pb-5 -mx-1 px-1"
          >
            {SPOTLIGHT_CARDS.map((card) => (
              <div
                key={card.num}
                tabIndex={0}
                onClick={() => onSelectCard(card)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCard(card);
                  }
                }}
                role="button"
                aria-label={`${card.title} — View details`}
                className="group relative snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%-60px)/4)] aspect-[3/4] rounded-[16px] overflow-hidden cursor-pointer focus-visible:outline-offset-4"
                style={{
                  backgroundColor: 'var(--surface)',
                  boxShadow: 'inset 0 0 0 1px var(--line)',
                }}
              >
                <MediaSlot
                  src={card.image}
                  alt={card.title}
                  slotCode={card.slotCode}
                  filter={card.filter}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105"
                  fallbackTitle={card.title}
                />

                {/* Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/95 via-[#0e0d0c]/32 to-[#0e0d0c]/40"
                />

                {/* Top Badge + Ghost Corner Index */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-2 z-10">
                  {card.badgeStyle === 'gold' && (
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tab text-[9px] font-bold tracking-[0.14em] uppercase"
                      style={{
                        backgroundColor: '#c9a45c',
                        color: '#121110',
                      }}
                    >
                      <Award className="w-3 h-3" />
                      {card.badge}
                    </span>
                  )}

                  {card.badgeStyle === 'accent' && (
                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-full font-mono-tab text-[9px] font-bold tracking-[0.14em] uppercase"
                      style={{
                        backgroundColor: 'var(--acc)',
                        color: 'var(--ink)',
                      }}
                    >
                      {card.badge}
                    </span>
                  )}

                  {card.badgeStyle === 'cream' && (
                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-full font-mono-tab text-[9px] font-bold tracking-[0.14em] uppercase text-[#f5edd8]"
                      style={{
                        backgroundColor: 'rgba(14,13,12,0.75)',
                        border: '1px solid var(--line-2)',
                      }}
                    >
                      {card.badge}
                    </span>
                  )}

                  <span
                    aria-hidden="true"
                    className="kfp-ghost-strong text-4xl leading-none"
                  >
                    {card.num}
                  </span>
                </div>

                {/* Base Title */}
                <div className="absolute bottom-5 left-5 right-5 text-[#f5edd8] z-10 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0">
                  <h3 className="text-lg sm:text-xl font-black tracking-tight leading-snug">
                    {card.title}
                  </h3>
                  <p className="kfp-hover-hint font-mono-tab text-[10px] tracking-[0.12em] uppercase text-[#cfc7b4]/80 mt-2">
                    Hover for details
                  </p>
                  <p className="kfp-touch-hint items-center gap-1 font-mono-tab text-[10px] font-bold tracking-[0.14em] uppercase mt-2" style={{ color: 'var(--acc)' }}>
                    Tap for details →
                  </p>
                </div>

                {/* Slide-Up #1b1a18 Hover/Focus Drawer */}
                <div
                  className="absolute inset-x-0 bottom-0 z-20 p-5 translate-y-[102%] group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 ease-out"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderTop: '1px solid var(--line-2)',
                    color: 'var(--cream)',
                  }}
                >
                  <div
                    className="font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase mb-1"
                    style={{ color: 'var(--acc)' }}
                  >
                    {card.num} · {card.badge}
                  </div>
                  <h3 className="text-base font-black tracking-tight leading-snug mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--muted)] mb-4">
                    {card.shortSummary}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono-tab text-[11px] font-bold tracking-[0.14em] uppercase"
                    style={{ color: 'var(--acc)' }}
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Bottom #1b1a18 Company Profile Deck Action Strip */}
        <Reveal delay={120} className="mt-10">
          <div className="kfp-card rounded-[16px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--acc-soft)',
                  color: 'var(--acc)',
                }}
              >
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase tracking-tight text-[var(--cream)]">
                  Company Profile Deck
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 max-w-[56ch]">
                  Access a concise overview of Kishore Film Productions, our 17
                  core capabilities, verified releases, and honours for brand
                  and label decks.
                </p>
                <div
                  className="inline-flex items-center mt-3 px-3 py-1 rounded-full font-mono-tab text-[10px] font-semibold tracking-[0.08em]"
                  style={{
                    color: '#cfc7b4',
                    backgroundColor: 'var(--well)',
                    boxShadow: 'inset 0 0 0 1px var(--line)',
                  }}
                >
                  For OTT Platforms · Studios · Brands · Investors
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onDownloadProfile}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold tracking-[0.12em] uppercase text-[var(--cream)] transition-colors hover:bg-[var(--surface-2)] cursor-pointer whitespace-nowrap"
                style={{ border: '1px solid var(--line-3)' }}
              >
                Download PDF
              </button>
              <button
                type="button"
                onClick={onStartEnquiry}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--acc)',
                  color: 'var(--ink)',
                }}
              >
                Start an Enquiry
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
