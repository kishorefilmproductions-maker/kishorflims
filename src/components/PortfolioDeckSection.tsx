import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { PORTFOLIO_TABS, PortfolioTab } from '../data/kfpData';
import { MediaSlot, Reveal, TiltCard } from './KfPrimitives';

interface PortfolioDeckSectionProps {
  onWatchTab: (tab: PortfolioTab) => void;
  onEnquireTab: (subject: string) => void;
  sectionNum?: string;
}

export function PortfolioDeckSection({
  onWatchTab,
  onEnquireTab,
  sectionNum = '01',
}: PortfolioDeckSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tab = PORTFOLIO_TABS[activeIdx];
  const pct = ((activeIdx + 1) / PORTFOLIO_TABS.length) * 100;

  return (
    <section
      id="portfolio"
      className="relative py-20 sm:py-28 overflow-x-clip"
      style={{
        backgroundColor: 'var(--bg)',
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
                {sectionNum}
              </span>
              <span
                className="w-8 h-px"
                style={{ backgroundColor: 'var(--acc)' }}
                aria-hidden="true"
              />
              <span className="font-mono-tab text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--faint)]">
                Featured Cinema · Film, TV, Ads &amp; OTT
              </span>
            </div>
            <h2>
              <span className="block kfp-h-thin text-[clamp(2.1rem,4.4vw,3.8rem)]">
                Featured
              </span>
              <span className="block kfp-h-black text-[clamp(2.35rem,5vw,4.35rem)]">
                Cinema<span style={{ color: 'var(--acc)' }}>.</span>
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--muted)] max-w-[46ch] leading-relaxed">
            From our Kashmir feature film FIRDOUS and mythological television to
            200+ commercial campaigns and OTT originals.
          </p>
        </Reveal>

        {/* Tabbed Poster Crate + Right #1b1a18 Card */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Vertical Category Tabs (Horizontal scrollable strip on mobile) */}
            <div className="lg:col-span-2">
              <div className="kfp-scroll-x overflow-x-auto pb-2 lg:overflow-visible lg:pb-0">
                <div className="flex lg:flex-col gap-2 min-w-max lg:min-w-0">
                  {PORTFOLIO_TABS.map((item, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`px-5 py-3 rounded-xl font-mono-tab text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap text-left flex items-center justify-between gap-3 ${
                          active ? 'lg:translate-x-[6px] shadow-lg' : 'lg:hover:-translate-y-0.5 lg:hover:translate-x-[2px]'
                        }`}
                        style={
                          active
                            ? {
                                backgroundColor: 'var(--acc)',
                                color: 'var(--ink)',
                              }
                            : {
                                backgroundColor: 'var(--surface)',
                                color: 'var(--cream)',
                                boxShadow: 'inset 0 0 0 1px var(--line)',
                              }
                        }
                      >
                        <span>{item.code}</span>
                        <span
                          className="text-[10px] hidden lg:inline"
                          style={{
                            color: active ? 'rgba(18,17,16,0.72)' : 'var(--faint)',
                          }}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sharp 4:5 Poster Preview (subtle overlapping fanned edge on desktop) */}
            <div className="lg:col-span-4 relative z-10 lg:-mr-3">
              <TiltCard
                maxTilt={5}
                className="relative aspect-[4/5] w-full rounded-[16px] overflow-hidden shadow-[0_28px_64px_rgba(0,0,0,0.68)]"
              >
                <div
                  className="w-full h-full"
                  style={{ boxShadow: 'inset 0 0 0 1px var(--line-2)' }}
                >
                  <MediaSlot
                    key={tab.code}
                    src={tab.image}
                    alt={tab.title}
                    slotCode={tab.slotCode}
                    filter={tab.filter}
                    className="w-full h-full panel-swap"
                    fallbackTitle={tab.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0e0d0c]/94 via-[#0e0d0c]/18 to-transparent"
                  />
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                    <span
                      className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(14, 13, 12, 0.88)',
                        color: 'var(--acc)',
                        boxShadow: 'inset 0 0 0 1px var(--acc-ring)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {tab.code}
                    </span>
                    <span
                      className="font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(14, 13, 12, 0.88)',
                        color: 'var(--acc)',
                        boxShadow: 'inset 0 0 0 1px var(--acc-ring)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      0{activeIdx + 1} / 0{PORTFOLIO_TABS.length}
                    </span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 text-[#f5edd8]">
                    <div
                      className="font-mono-tab text-[10px] font-bold tracking-[0.2em] uppercase mb-1.5"
                      style={{ color: 'var(--acc)' }}
                    >
                      {tab.kicker}
                    </div>
                    <div className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                      {tab.title}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Right #1b1a18 Rounded Card with Top --acc Progress Bar */}
            <div className="lg:col-span-6">
              <div className="kfp-card relative rounded-[16px] overflow-hidden flex flex-col justify-between h-full">
                {/* Top --acc Progress Bar */}
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: 'var(--well)' }}
                >
                  <div
                    className="h-full transition-all duration-500 ease-out"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: 'var(--acc)',
                    }}
                  />
                </div>

                {/* Ghost Numeral */}
                <div
                  aria-hidden="true"
                  className="kfp-ghost absolute top-6 right-6 text-[clamp(4.5rem,8vw,7.5rem)]"
                >
                  0{activeIdx + 1}
                </div>

                <div
                  key={tab.code}
                  className="relative z-10 p-7 sm:p-10 lg:pl-12 flex flex-col justify-between flex-1 panel-swap"
                >
                  <div>
                    <div className="font-mono-tab text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--faint)] mb-3">
                      {tab.kicker} <span aria-hidden="true">·</span> {tab.meta}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[var(--cream)] leading-tight mb-4 max-w-[18ch]">
                      {tab.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-7">
                      {tab.description}
                    </p>

                    {/* 2-Col Highlight Chips */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                      {tab.highlights.map((h) => (
                        <div
                          key={h.label}
                          className="kfp-card-well rounded-xl px-4 py-3.5"
                        >
                          <div className="font-mono-tab text-[9px] font-semibold tracking-[0.16em] uppercase text-[var(--faint)] mb-1">
                            {h.label}
                          </div>
                          <div className="text-sm font-bold text-[var(--cream)]">
                            {h.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* All 17 End-to-End Services Grouped Cleanly */}
                    {tab.groups && (
                      <div
                        className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 mb-7"
                        style={{ borderTop: '1px solid var(--line)' }}
                      >
                        {tab.groups.map((grp) => (
                          <div key={grp.heading}>
                            <h4
                              className="font-mono-tab text-[10px] font-bold tracking-[0.16em] uppercase mb-2"
                              style={{ color: 'var(--acc)' }}
                            >
                              {grp.heading}
                            </h4>
                            <ul className="space-y-1 text-xs sm:text-[13px] text-[var(--muted)]">
                              {grp.items.map((item) => (
                                <li key={item} className="leading-snug">
                                  · {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Watch Preview (solid --acc) + Enquire (outline cream) */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onWatchTab(tab)}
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
                      onClick={() => onEnquireTab(`${tab.code} — ${tab.title}`)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-[0.14em] uppercase text-[var(--cream)] transition-colors hover:bg-[var(--surface-2)] cursor-pointer"
                      style={{ border: '1px solid var(--line-3)' }}
                    >
                      Enquire
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
