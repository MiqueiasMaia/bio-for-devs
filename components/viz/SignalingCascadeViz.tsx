"use client";

const G = "var(--color-accent-green)";
const G40 = "color-mix(in srgb, var(--color-accent-green) 40%, transparent)";
const G20 = "color-mix(in srgb, var(--color-accent-green) 20%, transparent)";
const G06 = "color-mix(in srgb, var(--color-accent-green) 6%, transparent)";
const MUTED = "var(--color-text-muted)";
const MUTED_BRIGHT = "var(--color-text-secondary)";

function FlowParticles({ path, dur = 2.4, n = 4 }: { path: string; dur?: number; n?: number }) {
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

const NODES = ["LIGAND", "RECEPTOR", "RAS", "RAF", "MEK", "ERK", "TF", "GENE"];
const NY0 = 48;
const NSTEP = 31;
const NX = 72;
const NW = 92;
const NH = 18;

// Side compartment labels: (nodeIndex, label)
const COMPARTMENTS: [number, string][] = [
  [0, "extracellular"],
  [1, "membrane"],
  [2, "cytoplasm"],
  [6, "nucleus"],
];

export default function SignalingCascadeViz() {
  const nodeYs = NODES.map((_, i) => NY0 + i * NSTEP);
  const lastY = nodeYs[NODES.length - 1];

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
          @keyframes scNode  { 0%,100%{opacity:.25} 50%{opacity:.60} }
          @keyframes scGene  { 0%,100%{opacity:.35} 50%{opacity:.80} }
          @keyframes scPhospho { 0%,100%{opacity:.28;r:3} 50%{opacity:.88;r:4.5} }
          .sc-n{animation:scNode    4s ease-in-out infinite}
          .sc-g{animation:scGene    3s ease-in-out infinite}
          .sc-p{animation:scPhospho 4s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">SIGNALING CASCADE</text>
      <line x1="8" y1="18" x2="230" y2="18" stroke={G20} strokeWidth="0.4" />

      {/* Compartment dividers */}
      {COMPARTMENTS.map(([idx, label]) => (
        <g key={label}>
          <line x1="8" y1={nodeYs[idx] - NH / 2 - 6} x2={NX - 4} y2={nodeYs[idx] - NH / 2 - 6}
            stroke={G20} strokeWidth="0.3" />
          <text x="8" y={nodeYs[idx] + 4} fill={MUTED} fontSize="5.5">{label}</text>
        </g>
      ))}

      {/* Nodes */}
      {NODES.map((name, i) => {
        const y = nodeYs[i];
        const isGene = i === NODES.length - 1;
        return (
          <g key={name}>
            <rect x={NX} y={y - NH / 2} width={NW} height={NH} rx="2"
              fill={G06} stroke={G} strokeWidth={isGene ? 1.0 : 0.7}
              className={isGene ? "sc-g" : "sc-n"}
              style={{ animationDelay: `${i * 0.45}s` }} />
            <text x={NX + 8} y={y + 4} fill={G40} fontSize="7" letterSpacing="1.5">
              {name}
            </text>
            {/* Phospho mark — skip ligand (0) and gene (7) */}
            {i > 0 && i < NODES.length - 1 && (
              <circle cx={NX + NW - 11} cy={y} r="3.5" fill="none" stroke={G}
                strokeWidth="0.7" className="sc-p"
                style={{ animationDelay: `${i * 0.45}s` }} />
            )}
          </g>
        );
      })}

      {/* Connectors between nodes */}
      {nodeYs.slice(0, -1).map((y, i) => (
        <line key={i}
          x1={NX + NW / 2} y1={y + NH / 2}
          x2={NX + NW / 2} y2={nodeYs[i + 1] - NH / 2}
          stroke={G} strokeWidth="0.5" opacity="0.28" />
      ))}

      {/* Main signal flow */}
      <FlowParticles
        path={`M ${NX + NW / 2},${NY0} L ${NX + NW / 2},${lastY}`}
        dur={3.0}
        n={4}
      />

      {/* ERK → RAF feedback arc (i=5 → i=3) */}
      <path
        d={`M ${NX + NW},${nodeYs[5]} C 218,${nodeYs[5]} 218,${nodeYs[3]} ${NX + NW},${nodeYs[3]}`}
        stroke={G} strokeWidth="0.6" opacity="0.32" strokeDasharray="3 3" fill="none" />
      <polygon
        points={`${NX + NW - 5},${nodeYs[3] + 4} ${NX + NW},${nodeYs[3]} ${NX + NW + 5},${nodeYs[3] + 4}`}
        fill={G} opacity="0.32" />
      <text x="206" y={`${Math.round((nodeYs[5] + nodeYs[3]) / 2) + 3}`}
        fill={G20} fontSize="5.5" writingMode="vertical-rl" letterSpacing="1">
        feedback
      </text>

      {/* Code annotation */}
      <line x1="8" y1={lastY + 24} x2="230" y2={lastY + 24} stroke={G20} strokeWidth="0.4" />
      {[
        "// map_kinase_cascade.py",
        "ligand.bind(receptor)  → p_receptor",
        "ras.activate(raf)",
        "raf → mek → erk  # cascade",
        "erk.enter_nucleus() → gene_on",
      ].map((line, i) => (
        <text key={i} x="8" y={lastY + 38 + i * 13} fill={i === 0 ? G20 : G40}
          fontSize="7" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
