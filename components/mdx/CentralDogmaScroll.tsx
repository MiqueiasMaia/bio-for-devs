"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-driven explainer of the central dogma: the reader scrolls through six
 * steps (helix, unwind, transcribe, export, translate, fold) while a sticky SVG
 * stage animates each one and a code panel highlights the matching call.
 *
 * Colours come from the site's theme variables, so the figure follows the
 * light/dark theme. Under prefers-reduced-motion the stage jumps to each
 * step's end state instead of animating.
 */

type Locale = "en" | "pt";

const CODING = "ATGCCTGAGCTGGAGTAA".split("");
const PAIR: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const TO_RNA: Record<string, string> = { A: "A", T: "U", G: "G", C: "C" };
const AAS = ["Met", "Pro", "Glu", "Leu", "Glu"];
const N = CODING.length;
const X = (i: number) => 72 + i * 26;
const X0 = 60;
const X1 = 526;
const codonX = (k: number) => X(3 * k + 1);
const ROW_Y = 232;
const FOLD: [number, number][] = [
  [262, 150],
  [300, 118],
  [340, 140],
  [328, 188],
  [284, 196],
];
/** Timeline time at the end of each step, used when motion is reduced. */
const STOPS = [0, 1.05, 3.05, 4.15, 6.05, 7.4];

function strand(y: number, amp: number, phase: number): string {
  const pts: string[] = [];
  for (let x = X0; x <= X1; x += 6) {
    const yy = y + amp * Math.sin(((x - X0) / 180) * 2 * Math.PI + phase);
    pts.push(`${x} ${yy.toFixed(1)}`);
  }
  return "M" + pts.join(" L");
}

const HELIX_TOP = strand(160, 42, 0);
const HELIX_BOT = strand(160, 42, Math.PI);
const FLAT_TOP = strand(120, 0, 0);
const FLAT_BOT = strand(200, 0, 0);

const TEXT: Record<
  Locale,
  { steps: [string, string, string][]; note: string; code: [string, string][]; aria: string; labels: Record<string, string> }
> = {
  en: {
    steps: [
      ["1 · Source", "DNA holds the code", "Two strands wound into a helix. The coding strand of this tiny gene reads ATG CCT GAG CTG GAG TAA; the other strand is its complement."],
      ["2 · Unwind", "The helix opens", "RNA polymerase opens a short stretch of the helix. Laid flat, it is a ladder: every base paired with its complement — A with T, G with C."],
      ["3 · Transcribe", "Copy the template into mRNA", "The polymerase walks the template strand and writes a matching RNA, one base at a time. RNA uses U where DNA uses T."],
      ["4 · Export", "The message leaves; the source stays", "The mRNA moves off and the DNA closes again, unchanged. The genome is read-only: cells ship copies, never the original."],
      ["5 · Translate", "Three bases, one amino acid", "The ribosome reads the mRNA a codon at a time: AUG → Met, CCU → Pro, GAG → Glu, CUG → Leu, GAG → Glu. UAA is a stop codon, and the ribosome lets go."],
      ["6 · Fold", "The chain folds into a shape", "The amino acid chain folds in three dimensions. The shape, not the sequence alone, decides what the protein does."],
    ],
    note: "Simplified view: one short gene, no introns, no nucleus. The mRNA is the one in the translation lab below.",
    code: [
      ['dna = "ATGCCTGAGCTGGAGTAA"', ""],
      ["helix.unwind()", ""],
      ["mrna = dna.transcribe()", "# AUGCCUGAGCUGGAGUAA"],
      ["mrna.export()", "# DNA stays read-only"],
      ["protein = mrna.translate()", "# Met-Pro-Glu-Leu-Glu"],
      ["structure = protein.fold()", ""],
    ],
    aria: "Animated diagram of DNA, mRNA, a ribosome and a protein chain",
    labels: { dna: "DNA · double helix", mrna: "mRNA", pol: "RNA polymerase", rib: "ribosome", fold: "folded protein → a 3D structure" },
  },
  pt: {
    steps: [
      ["1 · Fonte", "O DNA guarda o código", "Duas fitas enroladas em hélice. A fita codificante deste gene minúsculo é ATG CCT GAG CTG GAG TAA; a outra fita é o seu complemento."],
      ["2 · Abrir", "A hélice se abre", "A RNA polimerase abre um trecho curto da hélice. Aberta, ela vira uma escada: cada base pareada com seu complemento — A com T, G com C."],
      ["3 · Transcrever", "Copiar o molde em mRNA", "A polimerase percorre a fita molde e escreve um RNA correspondente, base por base. O RNA usa U onde o DNA usa T."],
      ["4 · Exportar", "A mensagem sai; a fonte fica", "O mRNA se afasta e o DNA se fecha de novo, intacto. O genoma é somente leitura: a célula envia cópias, nunca o original."],
      ["5 · Traduzir", "Três bases, um aminoácido", "O ribossomo lê o mRNA um códon por vez: AUG → Met, CCU → Pro, GAG → Glu, CUG → Leu, GAG → Glu. UAA é um códon de parada, e o ribossomo se solta."],
      ["6 · Dobrar", "A cadeia se dobra numa forma", "A cadeia de aminoácidos se dobra em três dimensões. É a forma, e não só a sequência, que decide o que a proteína faz."],
    ],
    note: "Visão simplificada: um gene curto, sem íntrons, sem núcleo. O mRNA é o mesmo do lab de tradução abaixo.",
    code: [
      ['dna = "ATGCCTGAGCTGGAGTAA"', ""],
      ["helix.unwind()", ""],
      ["mrna = dna.transcribe()", "# AUGCCUGAGCUGGAGUAA"],
      ["mrna.export()", "# o DNA continua somente leitura"],
      ["protein = mrna.translate()", "# Met-Pro-Glu-Leu-Glu"],
      ["structure = protein.fold()", ""],
    ],
    aria: "Diagrama animado de DNA, mRNA, ribossomo e cadeia de proteína",
    labels: { dna: "DNA · dupla hélice", mrna: "mRNA", pol: "RNA polimerase", rib: "ribossomo", fold: "proteína dobrada → uma estrutura 3D" },
  },
};

const C = {
  ink: "var(--color-primary)",
  muted: "var(--color-text-muted)",
  accent: "var(--color-brand)",
  aa: "var(--color-primary)",
  bg: "var(--color-surface)",
};

export default function CentralDogmaScroll({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];
  const rootRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const chainRef = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const steps = stepsRef.current;
    if (!root || !steps) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const aa = q(".cds-aa");
      const setChain = () => {
        const pts = aa
          .filter((g) => Number(gsap.getProperty(g, "opacity")) > 0.05)
          .map((g) => `${gsap.getProperty(g, "x")} ${gsap.getProperty(g, "y")}`);
        chainRef.current?.setAttribute("d", pts.length > 1 ? "M" + pts.join(" L") : "");
      };

      gsap.set([q(".cds-bt"), q(".cds-bb"), q(".cds-rungs")], { opacity: 0 });
      gsap.set([q(".cds-rl"), q(".cds-pm"), q(".cds-mlabel"), q(".cds-fold")], { opacity: 0 });
      gsap.set(q(".cds-pol"), { x: X(0), opacity: 0 });
      gsap.set(q(".cds-rib"), { x: codonX(0), opacity: 0 });
      aa.forEach((g, i) => gsap.set(g, { x: codonX(i), y: ROW_Y, opacity: 0 }));

      const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" }, onUpdate: setChain });
      // unwind
      tl.to(q(".cds-pt"), { attr: { d: FLAT_TOP }, duration: 1 }, 0)
        .to(q(".cds-pb"), { attr: { d: FLAT_BOT }, duration: 1 }, 0)
        .to([q(".cds-bt"), q(".cds-bb"), q(".cds-rungs")], { opacity: 1, duration: 0.5 }, 0.5)
        .to(q(".cds-dlabel"), { opacity: 0, duration: 0.3 }, 0.2);
      // open and transcribe
      tl.to(q(".cds-top"), { y: -30, duration: 0.4 }, 1.1)
        .to(q(".cds-bot"), { y: 30, duration: 0.4 }, 1.1)
        .to(q(".cds-rungs"), { opacity: 0, duration: 0.3 }, 1.1)
        .to([q(".cds-pol"), q(".cds-pm")], { opacity: 1, duration: 0.2 }, 1.3)
        .to(q(".cds-pol"), { x: X(N - 1), duration: 1.4, ease: "none" }, 1.5)
        .to(q(".cds-rl"), { opacity: 1, duration: 0.05, stagger: 1.4 / N }, 1.5)
        .to(q(".cds-mlabel"), { opacity: 1, duration: 0.2 }, 2.7);
      // export; DNA closes
      tl.to(q(".cds-pol"), { opacity: 0, duration: 0.3 }, 3.1)
        .to(q(".cds-mrna"), { y: 70, duration: 0.7 }, 3.2)
        .to([q(".cds-top"), q(".cds-bot")], { y: 0, duration: 0.6 }, 3.3)
        .to(q(".cds-rungs"), { opacity: 1, duration: 0.4 }, 3.5)
        .to([q(".cds-top"), q(".cds-bot"), q(".cds-rungs")], { opacity: 0.3, duration: 0.4 }, 3.7);
      // translate
      tl.to(q(".cds-rib"), { opacity: 1, duration: 0.3 }, 4.2);
      AAS.forEach((_, k) => {
        const at = 4.5 + k * 0.24;
        if (k > 0) tl.to(q(".cds-rib"), { x: codonX(k), duration: 0.18, ease: "none" }, at);
        tl.to(aa[k], { opacity: 1, duration: 0.12 }, at + 0.14);
      });
      tl.to(q(".cds-rib"), { x: codonX(5), duration: 0.18, ease: "none" }, 4.5 + 5 * 0.24)
        .to(q(".cds-rib"), { opacity: 0, duration: 0.25 }, 5.85);
      // fold
      tl.to([q(".cds-top"), q(".cds-bot"), q(".cds-rungs")], { opacity: 0, duration: 0.3 }, 6.1)
        .to(q(".cds-mrna"), { opacity: 0.25, duration: 0.3 }, 6.1);
      aa.forEach((g, i) => tl.to(g, { x: FOLD[i][0], y: FOLD[i][1], duration: 0.8 }, 6.2));
      tl.to(q(".cds-fold"), { opacity: 1, duration: 0.3 }, 6.8).to({}, { duration: 0.4 }, 7);

      ScrollTrigger.create({
        trigger: steps,
        start: "top center",
        end: "bottom bottom",
        ...(reduce ? {} : { scrub: 0.6, animation: tl }),
        onUpdate: (self) => {
          const i = Math.min(5, Math.floor(self.progress * 6));
          setActive(i);
          if (reduce) tl.progress(STOPS[i] / tl.duration());
        },
      });
      setChain();
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="wide my-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
      <div className="sticky top-16 z-10 -mx-5 px-5 pt-3 pb-3 md:-mx-10 md:px-10 lg:order-2 lg:col-span-7 lg:mx-0 lg:flex lg:h-[calc(100vh-64px)] lg:flex-col lg:justify-center lg:gap-3 lg:px-0 lg:pt-0 lg:pb-0" style={{ backgroundColor: "var(--color-background)" }}>
        <div className="rounded-2xl" style={{ backgroundColor: "var(--color-surface)" }}>
          <svg viewBox="0 0 600 420" role="img" aria-label={t.aria} className="block h-auto w-full max-h-[38vh] lg:max-h-[62vh]">
            <g className="cds-top">
              <path className="cds-pt" d={HELIX_TOP} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
              {CODING.map((b, i) => (
                <text key={i} className="cds-bt" x={X(i)} y={146} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>{b}</text>
              ))}
            </g>
            <g className="cds-rungs">
              {CODING.map((_, i) => (
                <line key={i} x1={X(i)} y1={152} x2={X(i)} y2={170} stroke={C.muted} strokeWidth={1.5} />
              ))}
            </g>
            <g className="cds-bot">
              <path className="cds-pb" d={HELIX_BOT} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
              {CODING.map((b, i) => (
                <text key={i} className="cds-bb" x={X(i)} y={188} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>{PAIR[b]}</text>
              ))}
            </g>
            <text className="cds-dlabel" x={300} y={40} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>{t.labels.dna}</text>
            <g className="cds-mrna">
              <path className="cds-pm" d={`M${X0} 272 H${X1}`} stroke={C.accent} strokeWidth={4} fill="none" strokeLinecap="round" />
              {CODING.map((b, i) => (
                <text key={i} className="cds-rl" x={X(i)} y={260} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.accent}>{TO_RNA[b]}</text>
              ))}
              <text className="cds-mlabel" x={X0} y={296} fontSize={13} fontWeight={600} fill={C.muted}>{t.labels.mrna}</text>
            </g>
            <g className="cds-pol">
              <ellipse cx={0} cy={240} rx={30} ry={34} fill={C.accent} opacity={0.14} />
              <ellipse cx={0} cy={240} rx={30} ry={34} fill="none" stroke={C.accent} strokeWidth={2} />
              <text x={0} y={300} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>{t.labels.pol}</text>
            </g>
            <g className="cds-rib">
              <rect x={-44} y={300} width={88} height={38} rx={18} fill={C.ink} opacity={0.12} />
              <rect x={-44} y={300} width={88} height={38} rx={18} fill="none" stroke={C.muted} strokeWidth={2} />
              <rect x={-40} y={348} width={80} height={24} rx={12} fill={C.ink} opacity={0.12} />
              <rect x={-40} y={348} width={80} height={24} rx={12} fill="none" stroke={C.muted} strokeWidth={2} />
              <text x={0} y={392} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>{t.labels.rib}</text>
            </g>
            <path ref={chainRef} stroke={C.aa} strokeWidth={2} fill="none" d="" />
            {AAS.map((a, i) => (
              <g key={i} className="cds-aa">
                <circle r={16} fill={C.aa} />
                <text y={4} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.bg}>{a}</text>
              </g>
            ))}
            <text className="cds-fold" x={300} y={380} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>{t.labels.fold}</text>
          </svg>
        </div>
        <pre
          className="mt-3 overflow-x-auto rounded-2xl px-5 py-4 text-[13px] leading-relaxed lg:mt-0 lg:text-[15px]"
          style={{ backgroundColor: "var(--color-code)", color: "#B4BBC6", fontFamily: "var(--font-code)" }}
          aria-label="Code"
        >
          {t.code.map(([line, comment], i) => (
            <span
              key={i}
              className="block rounded px-1.5 transition-colors"
              style={i === active ? { backgroundColor: "rgba(214, 74, 30, 0.22)", color: "#FFFFFF" } : undefined}
            >
              {line}
              {comment && <span style={{ color: "#8892A3" }}>{"  " + comment}</span>}
            </span>
          ))}
        </pre>
        <p className="mt-2 text-[13px] lg:mt-0" style={{ color: C.muted }}>{t.note}</p>
      </div>

      <div ref={stepsRef} className="pb-[20vh] lg:order-1 lg:col-span-5 lg:pb-[30vh]">
        {t.steps.map(([n, h, p], i) => (
          <div key={i} className="flex min-h-[70vh] items-end pb-6 lg:min-h-[85vh] lg:items-center lg:pb-0">
            <div
              className="w-full rounded-2xl p-7 transition-opacity"
              style={{ backgroundColor: "var(--color-surface)", opacity: i === active ? 1 : 0.45 }}
            >
              <div className="text-[15px] font-bold" style={{ color: "var(--color-brand-ink)" }}>{n}</div>
              <h3 className="mt-1 text-2xl font-bold leading-tight md:text-[30px]" style={{ color: "var(--color-primary)" }}>{h}</h3>
              <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
