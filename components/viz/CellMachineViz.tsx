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

export default function CellMachineViz() {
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
          @keyframes cmMembrane { 0%,100%{opacity:.22} 50%{opacity:.50} }
          @keyframes cmNucleus  { 0%,100%{opacity:.18} 50%{opacity:.46} }
          @keyframes cmMito     { 0%,100%{opacity:.18} 50%{opacity:.42} }
          @keyframes cmRibo     { 0%,100%{opacity:.28} 50%{opacity:.60} }
          .cm-m{animation:cmMembrane 6s ease-in-out infinite}
          .cm-n{animation:cmNucleus 4s ease-in-out infinite}
          .cm-t{animation:cmMito 5s ease-in-out infinite; animation-direction:reverse}
          .cm-r{animation:cmRibo 2.2s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">CELL</text>
      <line x1="34" y1="11" x2="230" y2="11" stroke={G20} strokeWidth="0.4" />

      {/* Cell membrane */}
      <rect x="8" y="20" width="222" height="232" rx="14" stroke={G} strokeWidth="0.75"
        fill={G06} className="cm-m" />
      <text x="8" y="264" fill={MUTED} fontSize="6" letterSpacing="1">
        plasma membrane · controlled interface
      </text>

      {/* Port labels */}
      <text x="54" y="19" fill={G20} fontSize="5" letterSpacing="1">[ signal in ]</text>
      <text x="148" y="253" fill={G20} fontSize="5" letterSpacing="1">[ secretion out ]</text>

      {/* Endoplasmic Reticulum */}
      <rect x="148" y="30" width="72" height="44" rx="3" stroke={G} strokeWidth="0.6"
        fill={G06} opacity="0.7" />
      <text x="154" y="46" fill={G40} fontSize="6" letterSpacing="0.5">ENDOPLASMIC</text>
      <text x="162" y="57" fill={G40} fontSize="6" letterSpacing="0.5">RETICULUM</text>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={153 + i * 16} y1="33" x2={153 + i * 16} y2="70"
          stroke={G} strokeWidth="0.3" opacity="0.18" />
      ))}

      {/* Nucleus */}
      <circle cx="88" cy="130" r="44" stroke={G} strokeWidth="0.75" fill={G06} className="cm-n" />
      <text x="64" y="124" fill={G40} fontSize="7" letterSpacing="1">NUCLEUS</text>
      <text x="70" y="136" fill={MUTED} fontSize="5.5">genome · read/write</text>
      {/* DNA helix dots inside nucleus */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={70 + i * 7} cy={147} r="2.2" fill={G06} stroke={G}
          strokeWidth="0.5" className="cm-n" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      {/* Nuclear pore channels */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={64 + i * 16} y="84" width="8" height="4" fill="none"
          stroke={G} strokeWidth="0.4" opacity="0.28" />
      ))}

      {/* Mitochondria */}
      <ellipse cx="178" cy="187" rx="36" ry="20" stroke={G} strokeWidth="0.75"
        fill={G06} className="cm-t" />
      <text x="152" y="183" fill={G40} fontSize="6" letterSpacing="0.5">MITOCHONDRIA</text>
      <text x="162" y="195" fill={MUTED} fontSize="5.5">ATP · energy bus</text>
      {[0, 1, 2].map((i) => (
        <line key={i} x1={154 + i * 13} y1="170" x2={154 + i * 13} y2="204"
          stroke={G} strokeWidth="0.4" opacity="0.18" />
      ))}

      {/* Ribosomes scattered */}
      {([
        [28, 62], [22, 102], [30, 165], [22, 210],
        [140, 215], [215, 102], [212, 148], [210, 210],
      ] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill={G06} stroke={G}
          strokeWidth="0.4" opacity="0.55" className="cm-r"
          style={{ animationDelay: `${i * 0.22}s` }} />
      ))}

      {/* Particle flows */}
      <FlowParticles path="M 75,20 L 75,86" dur={1.8} />
      <FlowParticles path="M 120,106 C 128,68 148,60 148,52" dur={2.6} />
      <FlowParticles path="M 220,52 L 230,52" dur={1.4} n={1} />
      <FlowParticles path="M 115,160 C 136,185 142,187 142,187" dur={3.0} />
      <FlowParticles path="M 170,205 C 130,218 70,222 50,240" dur={3.5} />

      {/* Code annotation */}
      <line x1="8" y1="275" x2="230" y2="275" stroke={G20} strokeWidth="0.4" />
      {[
        "// cell_system.py",
        "nucleus.transcribe()      → mRNA",
        "ribosome.translate(mRNA)  → protein",
        "er.process(protein)       → secreted",
        "mitochondria.respire()    → ATP",
      ].map((line, i) => (
        <text key={i} x="8" y={289 + i * 13} fill={i === 0 ? G20 : G40}
          fontSize="7" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
