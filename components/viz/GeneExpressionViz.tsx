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

const N_BEADS = 9;
const BX0 = 14;
const BSPACING = 24;
const ENHANCER = new Set([2, 6]);

export default function GeneExpressionViz() {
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
          @keyframes geNuc  { 0%,100%{opacity:.25} 50%{opacity:.60} }
          @keyframes geEnh  { 0%,100%{opacity:.40} 50%{opacity:.92} }
          @keyframes geTF   { 0%,100%{opacity:.28} 50%{opacity:.68} }
          @keyframes geRNAP { 0%,100%{opacity:.35} 50%{opacity:.75} }
          @keyframes gemRNA { 0%,100%{opacity:.28} 50%{opacity:.65} }
          .ge-nuc {animation:geNuc  4s  ease-in-out infinite}
          .ge-enh {animation:geEnh  2.5s ease-in-out infinite}
          .ge-tf  {animation:geTF   3s  ease-in-out infinite}
          .ge-rnap{animation:geRNAP 3s  ease-in-out infinite}
          .ge-mrna{animation:gemRNA 3.5s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">GENE EXPRESSION</text>

      {/* ── CHROMATIN FIBER ── */}
      <text x="8" y="32" fill={MUTED} fontSize="6.5" letterSpacing="2">CHROMATIN FIBER</text>
      <line x1={BX0 + 6} y1="78" x2={BX0 + (N_BEADS - 1) * BSPACING + 6} y2="78"
        stroke={G} strokeWidth="0.4" opacity="0.15" />
      {Array.from({ length: N_BEADS }, (_, i) => {
        const isEnhancer = ENHANCER.has(i);
        return (
          <circle key={i} cx={BX0 + i * BSPACING + 6} cy={78} r={isEnhancer ? 9 : 7}
            fill={G06} stroke={G} strokeWidth={isEnhancer ? 1.0 : 0.6}
            className={isEnhancer ? "ge-enh" : "ge-nuc"}
            style={{ animationDelay: `${i * 0.3}s` }} />
        );
      })}
      <text x={BX0 + 2 * BSPACING - 2} y="94" fill={G40} fontSize="5.5">ENH</text>
      <text x={BX0 + 6 * BSPACING - 2} y="94" fill={G40} fontSize="5.5">ENH</text>

      {/* ── TRANSCRIPTION FACTORS ── */}
      <text x="8" y="116" fill={MUTED} fontSize="6.5" letterSpacing="2">TRANSCRIPTION FACTORS</text>
      {/* TF1 */}
      <rect x={BX0 + 2 * BSPACING - 8} y="124" width="28" height="16" rx="2"
        fill={G06} stroke={G} strokeWidth="0.75" className="ge-tf" />
      <text x={BX0 + 2 * BSPACING - 5} y="135" fill={G40} fontSize="6">TF·A</text>
      {/* TF2 */}
      <rect x={BX0 + 6 * BSPACING - 8} y="124" width="28" height="16" rx="2"
        fill={G06} stroke={G} strokeWidth="0.75" className="ge-tf"
        style={{ animationDelay: "0.8s" }} />
      <text x={BX0 + 6 * BSPACING - 5} y="135" fill={G40} fontSize="6">TF·B</text>

      {/* TF → enhancer connectors */}
      <line x1={BX0 + 2 * BSPACING + 6} y1="124" x2={BX0 + 2 * BSPACING + 6} y2="87"
        stroke={G} strokeWidth="0.5" opacity="0.32" strokeDasharray="2 2" />
      <line x1={BX0 + 6 * BSPACING + 6} y1="124" x2={BX0 + 6 * BSPACING + 6} y2="87"
        stroke={G} strokeWidth="0.5" opacity="0.32" strokeDasharray="2 2" />

      <FlowParticles path={`M ${BX0 + 2 * BSPACING + 6},114 L ${BX0 + 2 * BSPACING + 6},88`} dur={2.0} />
      <FlowParticles path={`M ${BX0 + 6 * BSPACING + 6},114 L ${BX0 + 6 * BSPACING + 6},88`} dur={2.0} />

      {/* ── TRANSCRIPTION / RNAP ── */}
      <text x="8" y="166" fill={MUTED} fontSize="6.5" letterSpacing="2">TRANSCRIPTION</text>
      {/* Gene fiber */}
      <line x1="8" y1="185" x2="230" y2="185" stroke={G} strokeWidth="0.4" opacity="0.14" />
      <text x="48" y="181" fill={G20} fontSize="5.5" letterSpacing="1">── GENE ──</text>
      {/* RNAP block */}
      <rect x="170" y="176" width="40" height="20" rx="2"
        fill={G06} stroke={G} strokeWidth="0.85" className="ge-rnap" />
      <text x="175" y="190" fill={G40} fontSize="6.5">RNAP</text>
      {/* Direction arrow */}
      <polygon points="8,188 15,185 8,182" fill={G} opacity="0.40" />
      {/* RNAP traversal particles (right → left) */}
      <FlowParticles path="M 170,185 L 18,185" dur={4.0} n={3} />

      {/* ── mRNA OUTPUT ── */}
      <text x="8" y="218" fill={MUTED} fontSize="6.5" letterSpacing="2">mRNA OUTPUT</text>
      <line x1="18" y1="236" x2="206" y2="236" stroke={G} strokeWidth="0.4" opacity="0.12" />
      <text x="8" y="239" fill={G20} fontSize="6">5′</text>
      <text x="208" y="239" fill={G20} fontSize="6">3′</text>
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={22 + i * 24} cy={236} r="8"
          fill={G06} stroke={G} strokeWidth="0.75" className="ge-mrna"
          style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <FlowParticles path="M 18,236 L 200,236" dur={3.2} n={3} />

      {/* Code annotation */}
      <line x1="8" y1="268" x2="230" y2="268" stroke={G20} strokeWidth="0.4" />
      {[
        "// gene_expression.py",
        "tf.bind(enhancer)        → open_chromatin",
        "rnap.traverse(gene)      → mRNA",
        "mRNA.export(nucleus→cytoplasm)",
        "ribosome.translate(mRNA) → protein",
      ].map((line, i) => (
        <text key={i} x="8" y={282 + i * 13} fill={i === 0 ? G20 : G40}
          fontSize="7" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
