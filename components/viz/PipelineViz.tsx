"use client";

const G = "var(--color-accent-green)";
const G40 = "color-mix(in srgb, var(--color-accent-green) 40%, transparent)";
const G20 = "color-mix(in srgb, var(--color-accent-green) 20%, transparent)";
const G06 = "color-mix(in srgb, var(--color-accent-green) 6%, transparent)";
const MUTED = "var(--color-text-muted)";
const MUTED_BRIGHT = "var(--color-text-secondary)";

function FlowParticles({ path, dur = 2.4, n = 3 }: { path: string; dur?: number; n?: number }) {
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

const STAGES = [
  { name: "FASTQ",          desc: "raw reads · phred scores" },
  { name: "ALIGNMENT",      desc: "bwa mem · reference genome" },
  { name: "BAM",            desc: "sorted · indexed · deduped" },
  { name: "VARIANT CALL",   desc: "gatk HaplotypeCaller" },
  { name: "VCF",            desc: "SNPs · INDELs · SV" },
  { name: "ANNOTATION",     desc: "VEP · ClinVar · OMIM" },
  { name: "REPORT",         desc: "clinical · actionable" },
];

const NY0 = 42;
const NSTEP = 46;
const NX = 28;
const NW = 128;
const NH = 20;

export default function PipelineViz() {
  const nodeYs = STAGES.map((_, i) => NY0 + i * NSTEP);
  const cx = NX + NW / 2;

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
          @keyframes plNode   { 0%,100%{opacity:.25} 50%{opacity:.60} }
          @keyframes plReport { 0%,100%{opacity:.35} 50%{opacity:.82} }
          @keyframes plQC     { 0%,100%{opacity:.22} 50%{opacity:.55} }
          .pl-n{animation:plNode   4s ease-in-out infinite}
          .pl-r{animation:plReport 3s ease-in-out infinite}
          .pl-q{animation:plQC     5s ease-in-out infinite}
        `}</style>
      </defs>

      {/* Title */}
      <text x="8" y="14" fill={MUTED_BRIGHT} fontSize="7.5" letterSpacing="3">PIPELINE</text>
      <line x1="68" y1="11" x2="230" y2="11" stroke={G20} strokeWidth="0.4" />
      <text x="8" y="26" fill={MUTED} fontSize="6" letterSpacing="1">bioinformatics · DAG · data flow</text>

      {/* Pipeline nodes */}
      {STAGES.map(({ name, desc }, i) => {
        const y = nodeYs[i];
        const isReport = i === STAGES.length - 1;
        return (
          <g key={name}>
            <rect x={NX} y={y - NH / 2} width={NW} height={NH} rx="2"
              fill={G06} stroke={G} strokeWidth={isReport ? 1.0 : 0.7}
              className={isReport ? "pl-r" : "pl-n"}
              style={{ animationDelay: `${i * 0.4}s` }} />
            {/* Terminal-style prefix */}
            <text x={NX + 6} y={y + 4} fill={G20} fontSize="6">$</text>
            <text x={NX + 16} y={y + 4} fill={G40} fontSize="6.5" letterSpacing="1">
              {name}
            </text>
            {/* Desc to the right */}
            <text x={NX + NW + 6} y={y + 4} fill={MUTED} fontSize="5.5">
              {desc}
            </text>
          </g>
        );
      })}

      {/* Connectors */}
      {nodeYs.slice(0, -1).map((y, i) => (
        <line key={i}
          x1={cx} y1={y + NH / 2}
          x2={cx} y2={nodeYs[i + 1] - NH / 2}
          stroke={G} strokeWidth="0.5" opacity="0.28" />
      ))}

      {/* Main data flow particles */}
      <FlowParticles
        path={`M ${cx},${NY0} L ${cx},${nodeYs[STAGES.length - 1]}`}
        dur={3.5}
        n={3}
      />

      {/* QC branch from ALIGNMENT (i=1) */}
      {(() => {
        const qy = nodeYs[1];
        const qx = NX + NW + 4;
        return (
          <g>
            {/* Branch line */}
            <line x1={NX + NW} y1={qy} x2={qx + 40} y2={qy}
              stroke={G} strokeWidth="0.5" opacity="0.32" />
            {/* QC node */}
            <rect x={qx + 40} y={qy - 12} width={56} height={24} rx="2"
              fill={G06} stroke={G} strokeWidth="0.6" className="pl-q" />
            <text x={qx + 45} y={qy - 2} fill={G40} fontSize="5.5">QC</text>
            <text x={qx + 44} y={qy + 9} fill={G40} fontSize="5.5">CHECK</text>
            {/* Pass label */}
            <text x={qx + 46} y={qy + 28} fill={G20} fontSize="5.5">PASS ↓</text>
            {/* Fail label */}
            <text x={qx + 46} y={qy - 20} fill={MUTED} fontSize="5.5">FAIL ✗</text>
            {/* QC particles */}
            <FlowParticles path={`M ${NX + NW},${qy} L ${qx + 40},${qy}`} dur={2.0} n={1} />
          </g>
        );
      })()}

      {/* File format badges */}
      {[0, 2, 4].map((i) => {
        const y = nodeYs[i];
        const ext = [".fastq", ".bam", ".vcf"][i === 0 ? 0 : i === 2 ? 1 : 2];
        return (
          <text key={i} x={NX + NW - 36} y={y + 4}
            fill={G20} fontSize="5.5" letterSpacing="0.5">
            {ext}
          </text>
        );
      })}

      {/* Code annotation */}
      <line x1="8" y1="370" x2="230" y2="370" stroke={G20} strokeWidth="0.4" />
      {[
        "# pipeline.smk (Snakemake)",
        "rule align: input=fastq → bam",
        "rule call:  input=bam  → vcf",
      ].map((line, i) => (
        <text key={i} x="8" y={380 + i * 10} fill={i === 0 ? G20 : G40}
          fontSize="6.5" letterSpacing="0.5">
          {line}
        </text>
      ))}
    </svg>
  );
}
