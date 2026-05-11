"use client";

const G = "var(--color-accent-green)";
const G40 = "color-mix(in srgb, var(--color-accent-green) 40%, transparent)";
const G20 = "color-mix(in srgb, var(--color-accent-green) 20%, transparent)";
const G06 = "color-mix(in srgb, var(--color-accent-green) 6%, transparent)";
const MUTED = "var(--color-text-muted)";
const MUTED_BRIGHT = "var(--color-text-secondary)";

function FlowParticles({ path, dur = 2.4, n = 2 }: { path: string; dur?: number; n?: number }) {
  const step = dur / n;
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} r="1.5" fill={G}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${i * step}s`} path={path} />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.12;0.88;1"
            dur={`${dur}s`}
            repeatCount="indefinite"
            begin={`${i * step}s`}
          />
        </circle>
      ))}
    </>
  );
}

const VX = 72;
const VY = 100;
const VR = 22;
const SPIKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const DEG = Math.PI / 180;

function spike(angle: number) {
  const cos = Math.cos(angle * DEG);
  const sin = Math.sin(angle * DEG);
  return {
    x1: VX + VR * cos,
    y1: VY + VR * sin,
    x2: VX + (VR + 10) * cos,
    y2: VY + (VR + 10) * sin,
  };
}

function Antibody({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g opacity="0.55">
      <line x1={cx} y1={cy + 10} x2={cx} y2={cy} stroke={G} strokeWidth="0.7" />
      <line x1={cx} y1={cy} x2={cx - 9} y2={cy - 10} stroke={G} strokeWidth="0.7" />
      <line x1={cx} y1={cy} x2={cx + 9} y2={cy - 10} stroke={G} strokeWidth="0.7" />
      <circle cx={cx - 9} cy={cy - 10} r="2.5" fill={G06} stroke={G} strokeWidth="0.5" />
      <circle cx={cx + 9} cy={cy - 10} r="2.5" fill={G06} stroke={G} strokeWidth="0.5" />
    </g>
  );
}

export default function VirusImmunityViz() {
  return (
    <svg
      viewBox="0 0 238 392"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ fontFamily: "ui-monospace, monospace" }}
    >
      <defs>
        <style>{`
          @keyframes viVirus  { 0%,100%{opacity:.28} 50%{opacity:.62} }
          @keyframes viImmune { 0%,100%{opacity:.22} 50%{opacity:.55} }
          @keyframes viCell   { 0%,100%{opacity:.30} 50%{opacity:.65} }
          @keyframes viAb     { 0%,100%{opacity:.40} 50%{opacity:.85} }
          .vi-v{animation:viVirus  3.5s ease-in-out infinite}
          .vi-i{animation:viImmune 4s   ease-in-out infinite}
          .vi-c{animation:viCell   5s   ease-in-out infinite}
          .vi-a{animation:viAb     2.5s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">IMMUNITY</text>
      <line x1="55" y1="11" x2="230" y2="11" stroke={G20} strokeWidth="0.4" />

      {/* ── VIRUS ── */}
      <circle cx={VX} cy={VY} r={VR} fill={G06} stroke={G} strokeWidth="0.85" className="vi-v" />
      {/* Viral RNA inside */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={VX - 6 + i * 6} cy={VY} r="2" fill={G06} stroke={G}
          strokeWidth="0.4" opacity="0.5" />
      ))}
      {/* Spike proteins */}
      {SPIKE_ANGLES.map((a) => {
        const s = spike(a);
        return (
          <g key={a}>
            <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
              stroke={G} strokeWidth="0.75" opacity="0.55" />
            <circle cx={s.x2} cy={s.y2} r="1.8" fill={G06} stroke={G}
              strokeWidth="0.4" opacity="0.6" />
          </g>
        );
      })}
      <text x="8" y="140" fill={G40} fontSize="6.5" letterSpacing="1">VIRUS</text>
      <text x="8" y="152" fill={MUTED} fontSize="5.5">icosahedral · RNA genome</text>

      {/* ── IMMUNE CELLS ── */}
      {/* NK cell */}
      <circle cx="178" cy="82" r="16" fill={G06} stroke={G} strokeWidth="0.75" className="vi-i" />
      <text x="163" y="80" fill={G40} fontSize="5.5" letterSpacing="0.5">NK</text>
      <text x="161" y="90" fill={G40} fontSize="5.5" letterSpacing="0.5">CELL</text>
      {/* T cell */}
      <circle cx="188" cy="152" r="13" fill={G06} stroke={G} strokeWidth="0.75"
        className="vi-i" style={{ animationDelay: "1s" }} />
      <text x="178" y="150" fill={G40} fontSize="5.5" letterSpacing="0.5">T</text>
      <text x="176" y="160" fill={G40} fontSize="5.5" letterSpacing="0.5">CELL</text>

      {/* ── ANTIBODIES ── */}
      <g className="vi-a">
        <Antibody cx={135} cy={92} />
      </g>
      <g className="vi-a" style={{ animationDelay: "0.7s" }}>
        <Antibody cx={148} cy={120} />
      </g>

      {/* Immune → virus particles */}
      <FlowParticles path="M 162,82 L 106,96" dur={2.2} />
      <FlowParticles path="M 175,148 L 110,118" dur={2.6} />

      {/* ── CELL SURFACE ── */}
      <rect x="8" y="188" width="222" height="10" rx="1"
        fill={G06} stroke={G} strokeWidth="0.6" className="vi-c" />
      <text x="8" y="210" fill={MUTED} fontSize="6" letterSpacing="1">cell membrane</text>

      {/* Receptor proteins on membrane */}
      {[38, 78, 118, 158].map((x, i) => (
        <g key={i}>
          <rect x={x - 5} y="170" width="10" height="18" rx="1"
            fill={G06} stroke={G} strokeWidth="0.5" opacity="0.70" />
          <text x={x - 4} y="168" fill={G20} fontSize="4.5">REC</text>
        </g>
      ))}

      {/* Spike → receptor docking particles */}
      <FlowParticles path={`M ${VX},${VY + VR + 10} L ${VX},170`} dur={2.0} />

      {/* Code annotation */}
      <line x1="8" y1="226" x2="230" y2="226" stroke={G20} strokeWidth="0.4" />
      {[
        "// immune_response.py",
        "virus.spike.bind(receptor)  → entry",
        "nk_cell.detect(infected)    → kill",
        "b_cell.produce(antibody)",
        "antibody.bind(virus)        → neutralize",
        "t_cell.coordinate(response) → memory",
      ].map((line, i) => (
        <text key={i} x="8" y={240 + i * 13} fill={i === 0 ? G20 : G40}
          fontSize="7" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
