"use client";

import gsap from "gsap";
import ScrollStory, { type StoryCodeLine, type StoryStep } from "./ScrollStory";

/**
 * Chapter 3.3: alternative splicing scrubbed by scroll. One pre-mRNA, two
 * isoforms: the spliceosome removes the introns and either includes exon 3
 * (isoform A) or skips it (isoform B), giving two different proteins — the
 * same source compiled with different feature flags.
 */

const NAVY = "var(--color-primary)";
const BRICK = "var(--color-brand)";
const MUTED = "var(--color-text-muted)";

const H = 26; // exon height
const PRE_Y = 78;
const A_Y = 188;
const B_Y = 300;
const OPTIONAL = 2; // exon 3 (index 2) is the alternative exon

/** Exon spans on the pre-mRNA. */
const PRE: [number, number][] = [[75, 145], [205, 275], [335, 395], [455, 525]];
/** Intron spans between them. */
const INTRONS: [number, number][] = [[145, 205], [275, 335], [395, 455]];
/** Exon spans once joined, per isoform. */
const ISO_A: [number, number][] = [[165, 235], [235, 305], [305, 365], [365, 435]];
const ISO_B: [number, (typeof ISO_A)[number] | null][] = [
  [0, [195, 265]],
  [1, [265, 335]],
  [2, null],
  [3, [335, 405]],
];

const TEXT: Record<"en" | "pt", { aria: string; steps: StoryStep[]; code: StoryCodeLine[]; note: string; pre: string; a: string; b: string; protA: string; protB: string; on: string; off: string }> = {
  en: {
    aria: "Animation of alternative splicing: one pre-mRNA becomes two isoforms and two different proteins",
    steps: [
      ["01", "One gene, one pre-mRNA", "Transcription copies the whole gene: exons, which will be kept, and introns, which will be cut out. Exon 3 (brick) is optional."],
      ["02", "The spliceosome reads the borders", "The spliceosome recognizes short signals at each intron's edges — usually GU at the start and AG at the end."],
      ["03", "Isoform A: everything in", "Introns loop out and are removed; the four exons are joined into a mature mRNA that includes exon 3."],
      ["04", "Isoform B: exon 3 skipped", "In another cell, or at another moment, regulatory proteins hide exon 3's splice sites. It is spliced out with the introns."],
      ["05", "Two proteins", "Each mRNA is translated into a different protein. Protein B lacks the stretch encoded by exon 3 — a domain that may change what it binds or where it goes."],
      ["06", "Feature flags", "Same source, different builds. About 95% of human multi-exon genes are spliced in more than one way."],
    ],
    code: [
      ["pre_mrna = transcribe(gene)", "# exons + introns"],
      ["sites = spliceosome.find_sites(pre_mrna)", "# GU…AG"],
      ["iso_a = splice(pre_mrna, exons=[1, 2, 3, 4])", ""],
      ["iso_b = splice(pre_mrna, exons=[1, 2, 4])", "# skip 3"],
      ["prot_a, prot_b = translate(iso_a), translate(iso_b)", ""],
      ['exons = [1, 2, 3, 4] if flags["exon3"] else [1, 2, 4]', ""],
    ],
    note: "Exon skipping is one of five modes of alternative splicing, and the most common (~40% of events).",
    pre: "pre-mRNA",
    a: "isoform A",
    b: "isoform B",
    protA: "protein A",
    protB: "protein B",
    on: "exon3 = on",
    off: "exon3 = off",
  },
  pt: {
    aria: "Animação do splicing alternativo: um pré-mRNA vira duas isoformas e duas proteínas diferentes",
    steps: [
      ["01", "Um gene, um pré-mRNA", "A transcrição copia o gene inteiro: éxons, que serão mantidos, e íntrons, que serão cortados. O éxon 3 (tijolo) é opcional."],
      ["02", "O spliceossomo lê as fronteiras", "O spliceossomo reconhece sinais curtos nas bordas de cada íntron — em geral GU no início e AG no fim."],
      ["03", "Isoforma A: tudo dentro", "Os íntrons formam alças e são removidos; os quatro éxons se juntam num mRNA maduro que inclui o éxon 3."],
      ["04", "Isoforma B: éxon 3 pulado", "Em outra célula, ou em outro momento, proteínas reguladoras escondem os sítios do éxon 3. Ele sai junto com os íntrons."],
      ["05", "Duas proteínas", "Cada mRNA é traduzido numa proteína diferente. A proteína B não tem o trecho codificado pelo éxon 3 — um domínio que pode mudar o que ela liga ou para onde vai."],
      ["06", "Feature flags", "Mesmo código-fonte, builds diferentes. Cerca de 95% dos genes humanos com vários éxons sofrem splicing de mais de uma forma."],
    ],
    code: [
      ["pre_mrna = transcribe(gene)", "# éxons + íntrons"],
      ["sites = spliceosome.find_sites(pre_mrna)", "# GU…AG"],
      ["iso_a = splice(pre_mrna, exons=[1, 2, 3, 4])", ""],
      ["iso_b = splice(pre_mrna, exons=[1, 2, 4])", "# pula o 3"],
      ["prot_a, prot_b = translate(iso_a), translate(iso_b)", ""],
      ['exons = [1, 2, 3, 4] if flags["exon3"] else [1, 2, 4]', ""],
    ],
    note: "O pulo de éxon é um dos cinco modos de splicing alternativo, e o mais comum (~40% dos eventos).",
    pre: "pré-mRNA",
    a: "isoforma A",
    b: "isoforma B",
    protA: "proteína A",
    protB: "proteína B",
    on: "exon3 = on",
    off: "exon3 = off",
  },
};

const color = (i: number) => (i === OPTIONAL ? BRICK : NAVY);
const intronFlat = ([a, b]: [number, number]) => `M ${a} ${PRE_Y} Q ${(a + b) / 2} ${PRE_Y} ${b} ${PRE_Y}`;
const intronLoop = ([a, b]: [number, number]) => `M ${a} ${PRE_Y} Q ${(a + b) / 2} ${PRE_Y - 56} ${b} ${PRE_Y}`;

function build(q: (s: string) => Element[]): gsap.core.Timeline {
  const isoA = q(".sp-a");
  const isoB = q(".sp-b");
  // joined exons start on top of their pre-mRNA copy, invisible
  isoA.forEach((el, k) => gsap.set(el, { x: PRE[k]![0] - ISO_A[k]![0], y: PRE_Y - A_Y, opacity: 0 }));
  const bIdx = ISO_B.filter(([, span]) => span).map(([i]) => i);
  isoB.forEach((el, k) => {
    const i = bIdx[k]!;
    const span = ISO_B[i]![1]!;
    gsap.set(el, { x: PRE[i]![0] - span[0], y: PRE_Y - B_Y, opacity: 0 });
  });
  gsap.set([q(".sp-site"), q(".sp-la"), q(".sp-lb"), q(".sp-flag"), q(".sp-skip")], { opacity: 0 });
  gsap.set(q(".sp-prot"), { scaleX: 0, transformOrigin: "0% 50%" });
  gsap.set(q(".sp-plabel"), { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  // 1 — hold
  tl.to({}, { duration: 0.8 }, 0);
  // 2 — splice sites
  tl.to(q(".sp-site"), { opacity: 1, duration: 0.2, stagger: 0.08 }, 0.9);
  // 3 — introns loop out, isoform A assembles
  INTRONS.forEach((span, k) => tl.to(q(".sp-intron")[k]!, { attr: { d: intronLoop(span) }, duration: 0.5 }, 1.9));
  tl.to(q(".sp-intron"), { opacity: 0.15, duration: 0.4 }, 2.4)
    .to(q(".sp-site"), { opacity: 0, duration: 0.3 }, 2.4)
    .to(isoA, { x: 0, y: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, 2.4)
    .to(q(".sp-la"), { opacity: 1, duration: 0.3 }, 3.1);
  // 4 — isoform B skips exon 3
  tl.to(q(".sp-skip"), { opacity: 1, duration: 0.3 }, 3.6)
    .to(isoB, { x: 0, y: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, 3.8)
    .to(q(".sp-lb"), { opacity: 1, duration: 0.3 }, 4.5);
  // 5 — two proteins
  tl.to(q(".sp-prot-a"), { scaleX: 1, duration: 0.6, ease: "none" }, 5.0)
    .to(q(".sp-prot-b"), { scaleX: 1, duration: 0.5, ease: "none" }, 5.3)
    .to(q(".sp-plabel"), { opacity: 1, duration: 0.3 }, 5.8);
  // 6 — feature flags
  tl.to(q(".sp-flag"), { opacity: 1, duration: 0.3, stagger: 0.2 }, 6.3).to({}, { duration: 0.6 }, 6.8);
  return tl;
}

/** The alternative-splicing figure for chapter 3.3. */
export default function SplicingScroll({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];
  const exon = (cls: string, [a, b]: [number, number], y: number, i: number) => (
    <g key={`${cls}${i}`} className={cls}>
      <rect x={a} y={y - H / 2} width={b - a} height={H} rx={6} fill={color(i)} />
      <text
        x={(a + b) / 2}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={13}
        fontWeight={700}
        fill={i === OPTIONAL ? "#FFFFFF" : "var(--color-on-primary)"}
      >
        {i + 1}
      </text>
    </g>
  );
  const label = (cls: string, text: string, y: number) => (
    <text className={cls} x={24} y={y} dominantBaseline="central" fontSize={13} fontWeight={700} fill={MUTED}>
      {text}
    </text>
  );

  return (
    <ScrollStory aria={t.aria} steps={t.steps} code={t.code} note={t.note} stops={[0.8, 1.8, 3.4, 4.9, 6.2, 7.4]} viewBox="0 0 600 420" build={build}>
      {label("", t.pre, PRE_Y - 30)}

      {/* introns: thin line that loops out when spliced */}
      {INTRONS.map((span, k) => (
        <path key={`in${k}`} className="sp-intron" d={intronFlat(span)} stroke={NAVY} strokeOpacity={0.45} strokeWidth={3} fill="none" />
      ))}
      {/* splice sites: GU at each intron's start, AG at its end */}
      {INTRONS.map(([a, b], k) => (
        <g key={`st${k}`} className="sp-site">
          <text x={a + 10} y={PRE_Y + 26} textAnchor="middle" fontSize={11} fontWeight={700} fill={BRICK}>GU</text>
          <text x={b - 10} y={PRE_Y + 26} textAnchor="middle" fontSize={11} fontWeight={700} fill={BRICK}>AG</text>
          <line x1={a} x2={a} y1={PRE_Y - 16} y2={PRE_Y + 14} stroke={BRICK} strokeWidth={2} />
          <line x1={b} x2={b} y1={PRE_Y - 16} y2={PRE_Y + 14} stroke={BRICK} strokeWidth={2} />
        </g>
      ))}
      {PRE.map((span, i) => exon("sp-pre", span, PRE_Y, i))}

      {/* isoforms */}
      {label("sp-la", t.a, A_Y - 32)}
      {ISO_A.map((span, i) => exon("sp-a", span, A_Y, i))}
      {label("sp-lb", t.b, B_Y - 32)}
      {ISO_B.map(([i, span]) => (span ? exon("sp-b", span, B_Y, i) : null))}
      <text className="sp-skip" x={365} y={B_Y - 32} textAnchor="middle" fontSize={12} fontWeight={700} fill={BRICK}>
        − 3
      </text>

      {/* proteins */}
      <g className="sp-prot sp-prot-a">
        {ISO_A.map(([a, b], i) => (
          <rect key={`pa${i}`} x={a + 2} y={A_Y + 24} width={b - a - 4} height={10} rx={5} fill={color(i)} fillOpacity={0.55} />
        ))}
      </g>
      <g className="sp-prot sp-prot-b">
        {ISO_B.map(([i, span]) =>
          span ? <rect key={`pb${i}`} x={span[0] + 2} y={B_Y + 24} width={span[1] - span[0] - 4} height={10} rx={5} fill={color(i)} fillOpacity={0.55} /> : null,
        )}
      </g>
      <text className="sp-plabel" x={24} y={A_Y + 29} dominantBaseline="central" fontSize={12} fill={MUTED}>{t.protA}</text>
      <text className="sp-plabel" x={24} y={B_Y + 29} dominantBaseline="central" fontSize={12} fill={MUTED}>{t.protB}</text>

      {/* feature flags */}
      <text className="sp-flag" x={455} y={A_Y} dominantBaseline="central" fontSize={13} fontWeight={700} fill={BRICK} style={{ fontFamily: "var(--font-code)" }}>
        {t.on}
      </text>
      <text className="sp-flag" x={425} y={B_Y} dominantBaseline="central" fontSize={13} fontWeight={700} fill={MUTED} style={{ fontFamily: "var(--font-code)" }}>
        {t.off}
      </text>
    </ScrollStory>
  );
}
