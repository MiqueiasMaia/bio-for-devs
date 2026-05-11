"use client";

const G = "var(--color-accent-green)";
const G40 = "color-mix(in srgb, var(--color-accent-green) 40%, transparent)";
const G20 = "color-mix(in srgb, var(--color-accent-green) 20%, transparent)";
const G06 = "color-mix(in srgb, var(--color-accent-green) 6%, transparent)";
const MUTED = "var(--color-text-muted)";
const MUTED_BRIGHT = "var(--color-text-secondary)";

function FlowParticles({ path, dur = 2.4, n = 2, begin = 0 }: {
  path: string; dur?: number; n?: number; begin?: number;
}) {
  const step = dur / n;
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} r="1.8" fill={G}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite"
            begin={`${begin + i * step}s`} path={path} />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.15;0.85;1"
            dur={`${dur}s`}
            repeatCount="indefinite"
            begin={`${begin + i * step}s`}
          />
        </circle>
      ))}
    </>
  );
}

type Neuron = { id: string; label: string; cx: number; cy: number };

const NEURONS: Neuron[] = [
  { id: "N0", label: "in",  cx:  35, cy: 140 },
  { id: "N1", label: "H1",  cx:  96, cy:  88 },
  { id: "N2", label: "H2",  cx:  96, cy: 192 },
  { id: "N3", label: "H3",  cx: 158, cy:  88 },
  { id: "N4", label: "H4",  cx: 158, cy: 192 },
  { id: "N5", label: "out", cx: 214, cy: 140 },
];

const NR = 15;

// Edges: [from_idx, to_idx]
const EDGES: [number, number][] = [
  [0, 1], [0, 2],
  [1, 3], [1, 4],
  [2, 3], [2, 4],
  [3, 5], [4, 5],
];

function edgePath(fromIdx: number, toIdx: number): string {
  const { cx: fx, cy: fy } = NEURONS[fromIdx];
  const { cx: tx, cy: ty } = NEURONS[toIdx];
  const dx = tx - fx;
  const dy = ty - fy;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len;
  const uy = dy / len;
  return `M ${fx + ux * NR},${fy + uy * NR} L ${tx - ux * NR},${ty - uy * NR}`;
}

// Spike chain: N0→N1→N3→N5 (top path)
const SPIKE_TOP: [number, number, number][] = [
  [0, 1, 0.0],
  [1, 3, 0.5],
  [3, 5, 1.0],
];

// Spike chain: N0→N2→N4→N5 (bottom path)
const SPIKE_BOT: [number, number, number][] = [
  [0, 2, 1.5],
  [2, 4, 2.0],
  [4, 5, 2.5],
];

export default function NeuronNetworkViz() {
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
          @keyframes nnSoma    { 0%,100%{opacity:.22} 50%{opacity:.55} }
          @keyframes nnOutput  { 0%,100%{opacity:.35} 50%{opacity:.85} }
          @keyframes nnAxon    { 0%,100%{opacity:.14} 50%{opacity:.28} }
          .nn-s{animation:nnSoma   4s ease-in-out infinite}
          .nn-o{animation:nnOutput 2.5s ease-in-out infinite}
          .nn-a{animation:nnAxon   5s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">NEURAL CIRCUIT</text>
      <line x1="8" y1="18" x2="230" y2="18" stroke={G20} strokeWidth="0.4" />

      {/* Labels */}
      <text x="8" y="32" fill={MUTED} fontSize="6" letterSpacing="1">spiking network · signal propagation</text>

      {/* Axon connections */}
      {EDGES.map(([fi, ti]) => {
        const f = NEURONS[fi], t = NEURONS[ti];
        const len = Math.hypot(t.cx - f.cx, t.cy - f.cy);
        const ux = (t.cx - f.cx) / len, uy = (t.cy - f.cy) / len;
        return (
          <line key={`${fi}-${ti}`}
            x1={f.cx + ux * NR} y1={f.cy + uy * NR}
            x2={t.cx - ux * NR} y2={t.cy - uy * NR}
            stroke={G} strokeWidth="0.55" className="nn-a" />
        );
      })}

      {/* Spike propagation — top path */}
      {SPIKE_TOP.map(([fi, ti, delay]) => (
        <FlowParticles key={`t${fi}-${ti}`} path={edgePath(fi, ti)} dur={3.0} n={1} begin={delay} />
      ))}
      {/* Spike propagation — bottom path */}
      {SPIKE_BOT.map(([fi, ti, delay]) => (
        <FlowParticles key={`b${fi}-${ti}`} path={edgePath(fi, ti)} dur={3.0} n={1} begin={delay} />
      ))}

      {/* Neuron soma circles */}
      {NEURONS.map(({ id, label, cx, cy }, i) => {
        const isOut = i === NEURONS.length - 1;
        const isIn  = i === 0;
        return (
          <g key={id}>
            <circle cx={cx} cy={cy} r={NR}
              fill={G06} stroke={G}
              strokeWidth={isOut ? 1.1 : 0.75}
              className={isOut ? "nn-o" : "nn-s"}
              style={{ animationDelay: `${i * 0.4}s` }} />
            <text x={cx - label.length * 2} y={cy + 3}
              fill={G40} fontSize="6" letterSpacing="0.5">
              {label}
            </text>
            {/* Dendrite tick marks on input neuron */}
            {isIn && (
              <>
                <line x1={cx - 22} y1={cy - 8} x2={cx - NR} y2={cy - 4} stroke={G} strokeWidth="0.5" opacity="0.35" />
                <line x1={cx - 22} y1={cy + 8} x2={cx - NR} y2={cy + 4} stroke={G} strokeWidth="0.5" opacity="0.35" />
              </>
            )}
          </g>
        );
      })}

      {/* Layer labels */}
      <text x="24" y="226" fill={MUTED} fontSize="5.5" letterSpacing="0.5">INPUT</text>
      <text x="80" y="226" fill={MUTED} fontSize="5.5" letterSpacing="0.5">HIDDEN L1</text>
      <text x="140" y="226" fill={MUTED} fontSize="5.5" letterSpacing="0.5">HIDDEN L2</text>
      <text x="200" y="226" fill={MUTED} fontSize="5.5" letterSpacing="0.5">OUT</text>

      {/* Membrane potential bar for output neuron */}
      <text x="8" y="248" fill={MUTED} fontSize="6" letterSpacing="1">MEMBRANE POTENTIAL · output neuron</text>
      <rect x="8" y="254" width="180" height="6" rx="1" fill={G06} stroke={G} strokeWidth="0.5" opacity="0.4" />
      <rect x="8" y="254" width="148" height="6" rx="1" fill={G} opacity="0.30" className="nn-o" />
      <text x="162" y="262" fill={G40} fontSize="5.5">threshold</text>
      <line x1="156" y1="251" x2="156" y2="264" stroke={G} strokeWidth="0.4" strokeDasharray="2 2" opacity="0.5" />

      {/* Code annotation */}
      <line x1="8" y1="278" x2="230" y2="278" stroke={G20} strokeWidth="0.4" />
      {[
        "// spiking_network.py",
        "neuron.receive(spike)  → depolarize",
        "if V >= threshold:",
        "    neuron.fire()      → propagate",
        "    neuron.reset(V_rest)",
      ].map((line, i) => (
        <text key={i} x="8" y={292 + i * 13} fill={i === 0 ? G20 : G40}
          fontSize="7" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
