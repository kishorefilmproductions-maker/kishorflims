import { useId } from 'react';

interface VinylDiscProps {
  isPlaying: boolean;
  labelTitle?: string;
  labelSub?: string;
  sideLabel?: string;
  compact?: boolean;
  fastSpin?: boolean;
  className?: string;
}

interface GrooveRing {
  r: number;
  stroke: string;
  width: number;
}

interface ShimmerArc {
  r: number;
  stroke: string;
  width: number;
  dash: string;
  rotate: number;
}

/**
 * Deterministic PRNG so micro-groove luminance and shimmer arcs stay stable
 * across re-renders with zero flicker and realistic physical vinyl variation.
 */
function seededUnit(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Generates 96+ ultra-fine concentric SVG grooves grouped into 5 distinct track
 * bands separated by smooth darker lead-in rings, plus a deadwax run-out band.
 */
function buildGrooveRings(): GrooveRing[] {
  const rings: GrooveRing[] = [];
  const totalOuter = 486;
  const totalInner = 212;
  const bandGaps = [430, 372, 314, 258];

  let idx = 0;
  for (let r = totalOuter; r >= totalInner; r -= 2.6) {
    const isBandGap = bandGaps.some((g) => Math.abs(r - g) < 2.9);
    if (isBandGap) {
      rings.push({
        r,
        stroke: 'rgba(0, 0, 0, 0.80)',
        width: 2.3,
      });
      continue;
    }

    const n = seededUnit(idx * 1.37 + r * 0.19);
    const isHighlight = idx % 2 === 0;
    if (isHighlight) {
      // Crisp micro-ridge highlight (subtle silver-cream variation per track)
      const bandBoost = r > 372 && r < 430 ? 0.022 : r > 258 && r < 314 ? 0.018 : 0;
      const alpha = (0.042 + n * 0.072 + bandBoost).toFixed(3);
      rings.push({
        r,
        stroke: `rgba(255, 252, 245, ${alpha})`,
        width: 0.65 + n * 0.52,
      });
    } else {
      // Deep micro-groove shadow trough
      const alpha = (0.42 + n * 0.28).toFixed(3);
      rings.push({
        r,
        stroke: `rgba(0, 0, 0, ${alpha})`,
        width: 1.05 + n * 0.6,
      });
    }
    idx += 1;
  }

  return rings;
}

/**
 * Generates asymmetric partial shimmer arcs & concentric specular flecks that
 * live INSIDE the rotating SVG group so your eyes unmistakably perceive the
 * entire black vinyl disc spinning — not just the center paper label.
 */
function buildShimmerArcs(): ShimmerArc[] {
  const arcs: ShimmerArc[] = [];
  const radii = [
    476, 464, 452, 439, 419, 408, 396, 383,
    361, 350, 338, 326, 303, 291, 279, 267,
    248, 236, 224,
  ];

  radii.forEach((r, idx) => {
    const n1 = seededUnit(idx * 4.13 + 7.1);
    const n2 = seededUnit(idx * 9.71 + 2.3);
    const circumference = 2 * Math.PI * r;
    const arcLenA = circumference * (0.06 + n1 * 0.09);
    const gapA = circumference * (0.31 + n2 * 0.14);
    const arcLenB = circumference * (0.04 + n2 * 0.08);
    const rest = Math.max(20, circumference - arcLenA - gapA - arcLenB);
    const alpha = (0.11 + n1 * 0.12).toFixed(3);
    const isWarm = idx % 5 === 1;

    arcs.push({
      r,
      stroke: isWarm
        ? `rgba(245, 225, 200, ${alpha})`
        : `rgba(255, 255, 255, ${alpha})`,
      width: 0.75 + n2 * 1.15,
      dash: `${arcLenA.toFixed(1)} ${gapA.toFixed(1)} ${arcLenB.toFixed(1)} ${rest.toFixed(1)}`,
      rotate: Math.round(n1 * 360),
    });
  });

  // Extra crisp specular micro-glint flecks along distinct groove tracks
  const fleckRadii = [445, 401, 343, 286, 231];
  fleckRadii.forEach((r, idx) => {
    const n = seededUnit(idx * 17.3 + 5.7);
    const circumference = 2 * Math.PI * r;
    const glint = circumference * 0.032;
    const gap = circumference * 0.46;
    arcs.push({
      r,
      stroke: `rgba(255, 255, 255, ${(0.18 + n * 0.09).toFixed(3)})`,
      width: 1.5,
      dash: `${glint.toFixed(1)} ${gap.toFixed(1)} ${(glint * 0.8).toFixed(1)} ${circumference.toFixed(1)}`,
      rotate: Math.round(idx * 68 + 18),
    });
  });

  return arcs;
}

const GROOVE_RINGS = buildGrooveRings();
const SHIMMER_ARCS = buildShimmerArcs();

export function VinylDisc({
  isPlaying,
  labelTitle = 'PYAAR DI DRIFT',
  labelSub = '1.1M Views · YT',
  sideLabel = 'SIDE A',
  compact = false,
  fastSpin = false,
  className = '',
}: VinylDiscProps) {
  const spinClass = fastSpin ? 'vinyl-lp__spin--fast' : 'vinyl-lp__spin';
  const uid = useId().replace(/:/g, '');
  const baseGradId = `vinylBase-${uid}`;
  const deadwaxGradId = `deadwax-${uid}`;
  const matrixPathId = `matrix-${uid}`;

  const runoutRings = [207, 201, 194, 189];

  return (
    <div className={`vinyl-lp ${isPlaying ? 'is-playing' : ''} ${className}`} aria-hidden="true">
      {/* OUTER GLOSSY RIM BEVEL & SPECULAR CATCHLIGHT */}
      <div className="vinyl-lp__rim" />

      {/* ROTATING LAYER: Grooves + Asymmetric Shimmer Arcs + Deadwax + Label */}
      <div
        className={`vinyl-lp__rotator ${spinClass} ${
          isPlaying ? 'is-running' : 'is-paused'
        }`}
      >
        <svg
          viewBox="0 0 1000 1000"
          className="w-full h-full block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Deep charcoal pressed 180g vinyl material gradient */}
            <radialGradient id={baseGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#060605" />
              <stop offset="35%" stopColor="#121110" />
              <stop offset="44%" stopColor="#191716" />
              <stop offset="68%" stopColor="#090808" />
              <stop offset="86%" stopColor="#171615" />
              <stop offset="96%" stopColor="#1f1e1c" />
              <stop offset="98.8%" stopColor="#2e2d2b" />
              <stop offset="100%" stopColor="#050505" />
            </radialGradient>

            {/* Deadwax glossy smooth inner run-out band */}
            <radialGradient id={deadwaxGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#070706" />
              <stop offset="85%" stopColor="#131211" />
              <stop offset="95%" stopColor="#232120" />
              <stop offset="100%" stopColor="#050505" />
            </radialGradient>

            <path
              id={matrixPathId}
              d="M 500, 500 m -196, 0 a 196,196 0 1,1 392,0 a 196,196 0 1,1 -392,0"
            />
          </defs>

          {/* Main pressed LP body */}
          <circle cx="500" cy="500" r="498" fill={`url(#${baseGradId})`} />

          {/* Subtle asymmetric brushed luminance patch inside rotating layer so spin is unmistakable */}
          <g opacity="0.5">
            <path
              d="M500 500 L500 14 A486 486 0 0 1 843 156 Z"
              fill="rgba(255,255,255,0.032)"
            />
            <path
              d="M500 500 L500 986 A486 486 0 0 1 157 844 Z"
              fill="rgba(255,255,255,0.028)"
            />
          </g>

          {/* Outer beveled rim highlight */}
          <circle
            cx="500"
            cy="500"
            r="493"
            fill="none"
            stroke="rgba(255,255,255,0.20)"
            strokeWidth="2.1"
          />
          <circle
            cx="500"
            cy="500"
            r="489"
            fill="none"
            stroke="rgba(0,0,0,0.88)"
            strokeWidth="2.6"
          />

          {/* 96+ concentric micro-grooves across 5 distinct track bands */}
          <g>
            {GROOVE_RINGS.map((ring, i) => (
              <circle
                key={i}
                cx="500"
                cy="500"
                r={ring.r}
                fill="none"
                stroke={ring.stroke}
                strokeWidth={ring.width}
              />
            ))}
          </g>

          {/* Asymmetric rotating shimmer arcs & micro-glint flecks */}
          {!compact && (
            <g className="vinyl-lp__shimmer-arcs">
              {SHIMMER_ARCS.map((arc, i) => (
                <circle
                  key={`arc-${i}`}
                  cx="500"
                  cy="500"
                  r={arc.r}
                  fill="none"
                  stroke={arc.stroke}
                  strokeWidth={arc.width}
                  strokeDasharray={arc.dash}
                  strokeLinecap="round"
                  transform={`rotate(${arc.rotate} 500 500)`}
                />
              ))}
            </g>
          )}
          {compact && (
            <g>
              <circle
                cx="500"
                cy="500"
                r="410"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="3.5"
                strokeDasharray="180 900 140 900"
                strokeLinecap="round"
                transform="rotate(24 500 500)"
              />
              <circle
                cx="500"
                cy="500"
                r="315"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2.8"
                strokeDasharray="140 760 120 760"
                strokeLinecap="round"
                transform="rotate(140 500 500)"
              />
            </g>
          )}

          {/* Smooth glossy Deadwax Run-Out Band (r=185..210) */}
          <circle cx="500" cy="500" r="210" fill={`url(#${deadwaxGradId})`} />
          <circle
            cx="500"
            cy="500"
            r="210"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />
          {runoutRings.map((r) => (
            <circle
              key={r}
              cx="500"
              cy="500"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.055)"
              strokeWidth="0.7"
            />
          ))}

          {/* Fine dark collar right around the paper label */}
          <circle cx="500" cy="500" r="181" fill="#090808" />

          {/* Subtle curved matrix etching hint in deadwax (rotates with disc) */}
          {!compact && (
            <text
              fill="rgba(245, 237, 216, 0.24)"
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: '10px',
                letterSpacing: '0.28em',
              }}
            >
              <textPath href={`#${matrixPathId}`} startOffset="12%">
                KFP-2017-LP01 · MASTERED IN MUMBAI
              </textPath>
            </text>
          )}
        </svg>

        {/* MATTE TEXTURED PAPER CENTER LABEL — Strict 1:1 Circle (35% diameter) */}
        <div
          className="vinyl-lp__label"
          style={{
            backgroundColor: 'var(--acc)',
            color: '#121110',
          }}
        >
          <div className="vinyl-lp__label-shading" />
          <div className="vinyl-lp__press-ring vinyl-lp__press-ring--outer" />
          <div className="vinyl-lp__press-ring vinyl-lp__press-ring--inner" />

          {compact ? (
            <div className="relative z-10 flex flex-col items-center justify-center">
              <span className="text-[7px] font-black tracking-[0.18em] uppercase opacity-95 leading-none">
                KF
              </span>
              <div className="w-2.5 h-2.5 rounded-full bg-[#050505] ring-1 ring-white/30 mt-0.5" />
            </div>
          ) : (
            <div className="relative z-10 flex flex-col items-center justify-between h-full w-full text-center leading-none">
              <div className="flex flex-col items-center pt-[6%]">
                <span
                  className="font-mono-tab font-bold uppercase tracking-[0.22em] opacity-80"
                  style={{ fontSize: 'clamp(6.5px, 0.56vw, 9px)' }}
                >
                  {sideLabel}
                </span>
                <span
                  className="font-black uppercase tracking-[0.06em] mt-[3%]"
                  style={{ fontSize: 'clamp(8px, 0.82vw, 13px)' }}
                >
                  KISHORE FILM
                </span>
                <span
                  className="font-bold uppercase tracking-[0.24em] opacity-75 mt-[1.5%]"
                  style={{ fontSize: 'clamp(5.5px, 0.44vw, 7.2px)' }}
                >
                  PRODUCTIONS
                </span>
              </div>

              <div className="vinyl-lp__spindle" />

              <div className="flex flex-col items-center pb-[5%] w-full px-[6%]">
                <span
                  className="font-black uppercase tracking-[0.04em] line-clamp-1 max-w-full"
                  style={{ fontSize: 'clamp(7px, 0.66vw, 10.5px)' }}
                >
                  {labelTitle}
                </span>
                <span
                  className="font-mono-tab font-semibold opacity-80 line-clamp-1 max-w-full mt-[2%]"
                  style={{ fontSize: 'clamp(5.8px, 0.5vw, 8px)' }}
                >
                  {labelSub}
                </span>
                <span
                  className="font-mono-tab font-bold uppercase tracking-[0.2em] opacity-70 mt-[3%]"
                  style={{ fontSize: 'clamp(5.2px, 0.42vw, 7px)' }}
                >
                  STEREO · 33⅓
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STATIONARY DUAL-AXIS ANISOTROPIC BOW-TIE SPECULAR SHEEN (gently breathes when playing) */}
      <div className={`vinyl-lp__sheen ${isPlaying ? 'is-playing' : ''}`} />

      {/* SECONDARY PERPENDICULAR SOFTER SHEEN */}
      <div className={`vinyl-lp__sheen-secondary ${isPlaying ? 'is-playing' : ''}`} />

      {/* CRISP OUTER 1PX CATCHLIGHT ARCS (top-right & bottom-left) */}
      <div className="vinyl-lp__edge-light" />
    </div>
  );
}
