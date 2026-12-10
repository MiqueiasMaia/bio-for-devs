"use client";

import gsap from "gsap";
import ScrollStory, { type StoryCodeLine, type StoryStep } from "./ScrollStory";

/**
 * Chapter 2.3: DNA replication scrubbed by scroll. Helicase opens the fork,
 * primase lays RNA primers, the leading strand is copied continuously, the
 * lagging strand in Okazaki fragments, and ligase seals two semiconservative
 * copies. Parent strands are navy, new strands blue, primers and enzymes brick.
 */

const TOP = "ATGCGTACCTGA"; // top template, 5'→3' left to right
const PAIR: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const BOT = [...TOP].map((b) => PAIR[b] ?? "N").join("");
const X = (i: number) => 60 + i * 44;
const CHUNKS = [[3, 2, 1, 0], [7, 6, 5, 4], [11, 10, 9, 8]]; // Okazaki fragments, copied right to left

const Y = { topClosed: 188, botClosed: 222, top: 96, lag: 132, lead: 278, bot: 314 };

const NAVY = "var(--color-primary)";
const NEW = "var(--color-accent-green)";
const BRICK = "var(--color-brand)";

const TEXT: Record<"en" | "pt", { aria: string; steps: StoryStep[]; code: StoryCodeLine[]; note: string; old: string; fresh: string; copy: string }> = {
  en: {
    aria: "Animation of DNA replication: the fork opens, both strands are copied, and two molecules result",
    steps: [
      ["01", "Two strands, two templates", "The parent molecule: two antiparallel strands held together by base pairs. Each one will be the template for a new partner."],
      ["02", "Helicase opens the fork", "Helicase breaks the hydrogen bonds and unzips the helix, opening a replication fork that travels along the molecule."],
      ["03", "Primase writes the start", "Polymerase can't start from nothing. Primase lays short RNA primers — the starting addresses polymerase will extend from."],
      ["04", "Leading strand: one continuous copy", "On one template, polymerase runs 5'→3' in the same direction as the fork, so it copies without stopping."],
      ["05", "Lagging strand: Okazaki fragments", "The other template runs the opposite way. Polymerase copies it backwards in short bursts, each starting from a new primer."],
      ["06", "Ligase seals: two clones", "Primers are replaced by DNA and ligase seals the gaps. Two molecules come out, each with one old strand and one new — semiconservative."],
    ],
    code: [
      ['dna = DoubleHelix("ATGCGTACCTGA")', "# parent"],
      ["fork = helicase.unwind(dna)", "# open"],
      ["primers = primase.prime(fork)", "# RNA starts"],
      ["leading = pol.extend(fork.bottom)", "# continuous"],
      ["lagging = [pol.extend(f) for f in fork.okazaki()]", ""],
      ["clones = ligase.seal(leading, lagging)", "# git clone"],
    ],
    note: "Simplified: real forks move both ways from each origin, and Okazaki fragments are 100–2,000 bases long.",
    old: "parent strand",
    fresh: "new strand",
    copy: "copy",
  },
  pt: {
    aria: "Animação da replicação do DNA: a forquilha abre, as duas fitas são copiadas e surgem duas moléculas",
    steps: [
      ["01", "Duas fitas, dois moldes", "A molécula-mãe: duas fitas antiparalelas unidas por pares de bases. Cada uma vai servir de molde para uma nova parceira."],
      ["02", "A helicase abre a forquilha", "A helicase quebra as pontes de hidrogênio e abre a hélice, criando uma forquilha de replicação que percorre a molécula."],
      ["03", "A primase escreve o início", "A polimerase não começa do zero. A primase deposita primers curtos de RNA — os endereços de partida que a polimerase vai estender."],
      ["04", "Fita líder: uma cópia contínua", "Num dos moldes, a polimerase anda 5'→3' no mesmo sentido da forquilha, então copia sem parar."],
      ["05", "Fita atrasada: fragmentos de Okazaki", "O outro molde corre no sentido oposto. A polimerase o copia de trás para frente em trechos curtos, cada um a partir de um novo primer."],
      ["06", "A ligase sela: dois clones", "Os primers viram DNA e a ligase sela as lacunas. Saem duas moléculas, cada uma com uma fita antiga e uma nova — semiconservativa."],
    ],
    code: [
      ['dna = DoubleHelix("ATGCGTACCTGA")', "# molécula-mãe"],
      ["fork = helicase.unwind(dna)", "# abre"],
      ["primers = primase.prime(fork)", "# inícios de RNA"],
      ["leading = pol.extend(fork.bottom)", "# contínua"],
      ["lagging = [pol.extend(f) for f in fork.okazaki()]", ""],
      ["clones = ligase.seal(leading, lagging)", "# git clone"],
    ],
    note: "Simplificado: forquilhas reais andam nos dois sentidos a partir de cada origem, e os fragmentos de Okazaki têm de 100 a 2.000 bases.",
    old: "fita original",
    fresh: "fita nova",
    copy: "cópia",
  },
};

/** Reads an element's animated position. */
const pos = (el: Element) => [Number(gsap.getProperty(el, "x")), Number(gsap.getProperty(el, "y"))] as const;
const visible = (el: Element) => Number(gsap.getProperty(el, "opacity")) > 0.05;

/** A backbone path through the given letters, offset above (-) or below (+). */
function trace(letters: Element[], dy: number): string {
  const pts = letters.filter(visible).map((el) => {
    const [x, y] = pos(el);
    return `${x} ${y + dy}`;
  });
  return pts.length > 1 ? "M" + pts.join(" L") : "";
}

function build(q: (s: string) => Element[]): gsap.core.Timeline {
  const top = q(".rp-top");
  const bot = q(".rp-bot");
  const lead = q(".rp-lead");
  const lag = q(".rp-lag");
  const rungs = q(".rp-rung");
  const [pTop, pBot, pLead, pLagAll] = [q(".rp-p-top")[0], q(".rp-p-bot")[0], q(".rp-p-lead")[0], q(".rp-p-lagall")[0]];
  const pLag = q(".rp-p-lag");

  top.forEach((el, i) => gsap.set(el, { x: X(i), y: Y.topClosed }));
  bot.forEach((el, i) => gsap.set(el, { x: X(i), y: Y.botClosed }));
  lead.forEach((el, i) => gsap.set(el, { x: X(i), y: Y.lead, opacity: 0 }));
  lag.forEach((el, i) => gsap.set(el, { x: X(i), y: Y.lag, opacity: 0 }));
  gsap.set([q(".rp-heli"), q(".rp-pol-lead"), q(".rp-pol-lag"), q(".rp-primer"), q(".rp-seal"), q(".rp-end"), pLagAll ?? []], { opacity: 0 });
  gsap.set(q(".rp-heli"), { x: X(0) - 22, y: (Y.topClosed + Y.botClosed) / 2 });
  gsap.set(q(".rp-pol-lead"), { x: X(0), y: Y.lead - 2 });
  gsap.set(q(".rp-pol-lag"), { x: X(3), y: Y.lag + 2 });

  const draw = () => {
    pTop?.setAttribute("d", trace(top, -16));
    pBot?.setAttribute("d", trace(bot, 16));
    pLead?.setAttribute("d", trace(lead, -16));
    CHUNKS.forEach((c, k) => pLag[k]?.setAttribute("d", trace([...c].sort((a, b) => a - b).map((i) => lag[i]!), 16)));
    pLagAll?.setAttribute("d", trace(lag, 16));
  };

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, onUpdate: draw });
  // 1 — parent molecule (hold)
  tl.to({}, { duration: 0.8 }, 0);
  // 2 — helicase opens the fork, left to right
  tl.to(q(".rp-heli"), { opacity: 1, duration: 0.2 }, 0.8).to(q(".rp-ends"), { opacity: 0, duration: 0.2 }, 0.9);
  top.forEach((el, i) => {
    const at = 1 + i * 0.13;
    tl.to(el, { y: Y.top, duration: 0.35 }, at)
      .to(bot[i]!, { y: Y.bot, duration: 0.35 }, at)
      .to(rungs[i]!, { opacity: 0, duration: 0.2 }, at)
      .to(q(".rp-heli"), { x: X(i) + 22, duration: 0.13, ease: "none" }, at);
  });
  tl.to(q(".rp-heli"), { opacity: 0, duration: 0.2 }, 2.6);
  // 3 — primase lays RNA primers
  tl.to(q(".rp-primer"), { opacity: 1, duration: 0.15, stagger: 0.12 }, 2.7);
  // 4 — leading strand, continuous, left to right
  tl.to(q(".rp-pol-lead"), { opacity: 1, duration: 0.2 }, 3.4);
  lead.forEach((el, i) => {
    const at = 3.5 + i * 0.11;
    tl.to(q(".rp-pol-lead"), { x: X(i), duration: 0.11, ease: "none" }, at).to(el, { opacity: 1, duration: 0.08 }, at + 0.05);
  });
  tl.to(q(".rp-pol-lead"), { opacity: 0, duration: 0.2 }, 4.9);
  // 5 — lagging strand, fragment by fragment, each copied right to left
  tl.to(q(".rp-pol-lag"), { opacity: 1, duration: 0.2 }, 5.0);
  CHUNKS.forEach((chunk, k) => {
    const start = 5.1 + k * 0.62;
    tl.set(q(".rp-pol-lag"), { x: X(chunk[0]!) }, start);
    chunk.forEach((i, j) => {
      const at = start + 0.06 + j * 0.13;
      tl.to(q(".rp-pol-lag"), { x: X(i), duration: 0.13, ease: "none" }, at).to(lag[i]!, { opacity: 1, duration: 0.08 }, at + 0.05);
    });
  });
  tl.to(q(".rp-pol-lag"), { opacity: 0, duration: 0.2 }, 7.0);
  // 6 — ligase: primers replaced, gaps sealed, two daughter molecules
  tl.to(q(".rp-primer"), { opacity: 0, duration: 0.3 }, 7.2)
    .to(q(".rp-seal"), { opacity: 1, scale: 1.6, transformOrigin: "50% 50%", duration: 0.25, stagger: 0.1 }, 7.3)
    .to(q(".rp-seal"), { opacity: 0, scale: 1, duration: 0.25 }, 7.75)
    .to(pLagAll ?? [], { opacity: 1, duration: 0.2 }, 7.6)
    .to(pLag, { opacity: 0, duration: 0.2 }, 7.6)
    .to([...top, ...lag], { y: "+=26", duration: 0.6 }, 8.0)
    .to([...bot, ...lead], { y: "-=26", duration: 0.6 }, 8.0)
    .to(q(".rp-end"), { opacity: 1, duration: 0.3 }, 8.5)
    .to({}, { duration: 0.5 }, 8.8);
  draw();
  return tl;
}

/** The replication figure for chapter 2.3. */
export default function ReplicationScroll({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];
  const letter = (cls: string, b: string, i: number, fill: string) => (
    <text key={`${cls}${i}`} className={cls} x={0} y={0} textAnchor="middle" dominantBaseline="central" fontSize={16} fontWeight={700} fill={fill}>
      {b}
    </text>
  );

  return (
    <ScrollStory aria={t.aria} steps={t.steps} code={t.code} note={t.note} stops={[0.8, 2.6, 3.3, 4.95, 7.05, 9.3]} viewBox="0 0 600 420" build={build}>
      {/* rungs between paired bases, visible while closed */}
      {[...TOP].map((_, i) => (
        <line key={`r${i}`} className="rp-rung" x1={X(i)} x2={X(i)} y1={Y.topClosed + 11} y2={Y.botClosed - 11} stroke={NAVY} strokeOpacity={0.35} strokeWidth={2} />
      ))}
      {/* backbones, redrawn every frame from the letters */}
      <path className="rp-p-top" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path className="rp-p-bot" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path className="rp-p-lead" stroke={NEW} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {CHUNKS.map((_, k) => (
        <path key={`lg${k}`} className="rp-p-lag" stroke={NEW} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <path className="rp-p-lagall" stroke={NEW} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* RNA primers: at the start of the leading strand and of each Okazaki fragment */}
      <rect className="rp-primer" x={X(0) - 18} y={Y.lead - 13} width={36} height={26} rx={7} fill={BRICK} fillOpacity={0.2} stroke={BRICK} strokeWidth={2} />
      {CHUNKS.map((c, k) => (
        <rect key={`pr${k}`} className="rp-primer" x={X(c[0]!) - 18} y={Y.lag - 13} width={36} height={26} rx={7} fill={BRICK} fillOpacity={0.2} stroke={BRICK} strokeWidth={2} />
      ))}

      {[...TOP].map((b, i) => letter("rp-top", b, i, NAVY))}
      {[...BOT].map((b, i) => letter("rp-bot", b, i, NAVY))}
      {[...BOT].map((b, i) => letter("rp-lag", b, i, NEW))}
      {[...TOP].map((b, i) => letter("rp-lead", b, i, NEW))}

      {/* enzymes */}
      <g className="rp-heli">
        <path d="M -14 -26 L 14 0 L -14 26 Z" fill={BRICK} />
      </g>
      <g className="rp-pol-lead">
        <rect x={-22} y={-17} width={44} height={34} rx={17} fill={BRICK} fillOpacity={0.9} />
        <text x={0} y={0} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={700} fill="#FFFFFF">Pol</text>
      </g>
      <g className="rp-pol-lag">
        <rect x={-22} y={-17} width={44} height={34} rx={17} fill={BRICK} fillOpacity={0.9} />
        <text x={0} y={0} textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={700} fill="#FFFFFF">Pol</text>
      </g>
      {[3.5, 7.5].map((i) => (
        <circle key={`s${i}`} className="rp-seal" cx={X(i)} cy={Y.lag + 16} r={6} fill={BRICK} />
      ))}

      {/* strand ends */}
      <text className="rp-ends" x={X(0) - 34} y={Y.topClosed} textAnchor="middle" dominantBaseline="central" fontSize={12} fill="var(--color-text-muted)">5&apos;</text>
      <text className="rp-ends" x={X(0) - 34} y={Y.botClosed} textAnchor="middle" dominantBaseline="central" fontSize={12} fill="var(--color-text-muted)">3&apos;</text>

      {/* result labels */}
      <g className="rp-end">
        <text x={300} y={Y.top + 26 - 46} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--color-text-secondary)">{t.copy} 1</text>
        <text x={300} y={Y.bot - 26 + 56} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--color-text-secondary)">{t.copy} 2</text>
        <g transform="translate(176 404)" fontSize={13} fill="var(--color-text-muted)">
          <rect x={0} y={-6} width={22} height={4} rx={2} fill={NAVY} />
          <text x={30} y={0}>{t.old}</text>
          <rect x={150} y={-6} width={22} height={4} rx={2} fill={NEW} />
          <text x={180} y={0}>{t.fresh}</text>
        </g>
      </g>
    </ScrollStory>
  );
}
