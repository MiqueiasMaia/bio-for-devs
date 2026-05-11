"use client";

const G = "var(--color-accent-green)";
const G40 = "color-mix(in srgb, var(--color-accent-green) 40%, transparent)";
const G20 = "color-mix(in srgb, var(--color-accent-green) 20%, transparent)";
const G06 = "color-mix(in srgb, var(--color-accent-green) 6%, transparent)";
const MUTED = "var(--color-text-muted)";
const MUTED_BRIGHT = "var(--color-text-secondary)";
const AMBER = "#ff8c00";
const AMBER20 = "color-mix(in srgb, #ff8c00 20%, transparent)";
const AMBER06 = "color-mix(in srgb, #ff8c00 6%, transparent)";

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

const N = 10;
const PITCH = 22;
const X0 = 8;
const MUT = 4; // index of mutated base
const CODON_START = 3;
const CODON_END = 5;

export default function MutationViz() {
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
          @keyframes mvBase   { 0%,100%{opacity:.28} 50%{opacity:.65} }
          @keyframes mvMut    { 0%,100%{opacity:.50;stroke:#ff8c00} 50%{opacity:1;stroke:#ffb347} }
          @keyframes mvCodon  { 0%,100%{opacity:.35} 50%{opacity:.80} }
          @keyframes mvMissense { 0%,100%{opacity:.30} 50%{opacity:.70} }
          @keyframes mvSilent { 0%,100%{opacity:.18} 50%{opacity:.38} }
          .mv-b {animation:mvBase    4s ease-in-out infinite}
          .mv-m {animation:mvMut     1.5s ease-in-out infinite}
          .mv-cd{animation:mvCodon   2s ease-in-out infinite}
          .mv-ms{animation:mvMissense 3s ease-in-out infinite}
          .mv-sl{animation:mvSilent  4s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">MUTATION</text>
      <line x1="65" y1="11" x2="230" y2="11" stroke={G20} strokeWidth="0.4" />
      <text x="8" y="26" fill={MUTED} fontSize="6.5" letterSpacing="1.5">DNA SEQUENCE · point mutation</text>

      {/* ── DNA Strand ── */}
      <text x={X0 - 1} y="44" fill={G20} fontSize="6">5′</text>
      <text x={X0 + (N - 1) * PITCH + 12} y="44" fill={G20} fontSize="6">3′</text>

      {/* Coding strand */}
      {Array.from({ length: N }, (_, i) => {
        const isMut = i === MUT;
        return (
          <rect key={i}
            x={X0 + i * PITCH} y={34} width={11} height={11}
            fill={isMut ? AMBER06 : G06}
            stroke={isMut ? AMBER : G}
            strokeWidth={isMut ? 1.1 : 0.75}
            className={isMut ? "mv-m" : "mv-b"}
            style={{ animationDelay: `${i * 0.28}s` }}
          />
        );
      })}

      {/* Base-pair connectors */}
      {Array.from({ length: N }, (_, i) => (
        <line key={i}
          x1={X0 + i * PITCH + 5.5} y1={45}
          x2={X0 + i * PITCH + 5.5} y2={61}
          stroke={i === MUT ? AMBER : G}
          strokeWidth="0.5"
          opacity={i === MUT ? 0.45 : 0.16}
          strokeDasharray={i % 4 === 0 ? "2 2" : undefined}
        />
      ))}

      {/* Template strand */}
      {Array.from({ length: N }, (_, i) => (
        <rect key={i}
          x={X0 + i * PITCH} y={61} width={11} height={11}
          fill={G06} stroke={G} strokeWidth="0.75"
          className="mv-b"
          style={{ animationDelay: `${i * 0.28 + 0.14}s` }}
        />
      ))}

      {/* Mutation label */}
      <text x={X0 + MUT * PITCH - 1} y="30" fill={AMBER} fontSize="6">▼</text>
      <text x={X0 + MUT * PITCH - 5} y="22" fill={AMBER} fontSize="5.5">BIT FLIP</text>

      {/* ── CODON BRACKET ── */}
      <text x="8" y="88" fill={MUTED} fontSize="6.5" letterSpacing="1.5">CODON AFFECTED</text>
      {/* Bracket under bases CODON_START..CODON_END */}
      {(() => {
        const bx = X0 + CODON_START * PITCH;
        const bw = (CODON_END - CODON_START + 1) * PITCH + 1;
        return (
          <g className="mv-cd">
            <rect x={bx} y="97" width={bw} height="12" rx="1"
              fill={AMBER06} stroke={AMBER} strokeWidth="0.6" strokeDasharray="2 2" />
            <text x={bx + 4} y="107" fill={AMBER} fontSize="5.5" letterSpacing="0.5">CODON</text>
          </g>
        );
      })()}

      {/* ── PROTEIN CHAIN ── */}
      <text x="8" y="128" fill={MUTED} fontSize="6.5" letterSpacing="1.5">PROTEIN IMPACT</text>
      <line x1={X0 + 5.5} y1="148" x2={X0 + (N - 1) * PITCH + 5.5} y2="148"
        stroke={G} strokeWidth="0.4" opacity="0.12" />
      {Array.from({ length: N }, (_, i) => {
        const isMissense = i === Math.floor(MUT / 3);
        const r = [5.5, 6.5, 4.5, 7, 5, 6, 4, 6.5, 5.5, 5][i];
        return (
          <circle key={i}
            cx={X0 + i * PITCH + 5.5} cy={148}
            r={r}
            fill={isMissense ? AMBER06 : G06}
            stroke={isMissense ? AMBER : G}
            strokeWidth={isMissense ? 1.0 : 0.75}
            className={isMissense ? "mv-ms" : "mv-b"}
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        );
      })}

      {/* ── BRANCH: SYNONYMOUS vs MISSENSE ── */}
      <text x="8" y="178" fill={MUTED} fontSize="6.5" letterSpacing="1.5">MUTATION TYPE</text>
      {/* Fork line */}
      <line x1="119" y1="185" x2="119" y2="196" stroke={G20} strokeWidth="0.5" />
      <line x1="60" y1="196" x2="178" y2="196" stroke={G20} strokeWidth="0.5" />

      {/* Synonymous branch (left) */}
      <line x1="60" y1="196" x2="60" y2="207" stroke={G20} strokeWidth="0.5" />
      <rect x="20" y="207" width="80" height="20" rx="2"
        fill={G06} stroke={G} strokeWidth="0.6" className="mv-sl" />
      <text x="26" y="221" fill={G40} fontSize="6.5" letterSpacing="0.5">SYNONYMOUS</text>
      <text x="28" y="240" fill={MUTED} fontSize="5.5">same amino acid</text>
      <text x="30" y="252" fill={G20} fontSize="5.5">protein unchanged</text>

      {/* Missense branch (right) */}
      <line x1="178" y1="196" x2="178" y2="207" stroke={G20} strokeWidth="0.5" />
      <rect x="138" y="207" width="80" height="20" rx="2"
        fill={AMBER06} stroke={AMBER} strokeWidth="0.6" className="mv-ms" />
      <text x="142" y="221" fill={AMBER} fontSize="6.5" letterSpacing="0.5">MISSENSE</text>
      <text x="146" y="240" fill={MUTED} fontSize="5.5">new amino acid</text>
      <text x="148" y="252" fill={AMBER20} fontSize="5.5">function altered</text>

      {/* Particles from mutation site downward */}
      <FlowParticles path={`M 119,77 L 119,183`} dur={2.8} />

      {/* Code annotation */}
      <line x1="8" y1="268" x2="230" y2="268" stroke={G20} strokeWidth="0.4" />
      {[
        "// mutation_classifier.py",
        "base_at(96) = 'A'  # was 'G'",
        "codon = read_codon(pos=32)",
        "if codon.aa == original.aa:",
        "    return 'synonymous'",
        "else: return 'missense'",
      ].map((line, i) => (
        <text key={i} x="8" y={282 + i * 13} fill={i === 0 ? G20 : G40}
          fontSize="7" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
