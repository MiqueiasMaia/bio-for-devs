"use client";

import gsap from "gsap";
import ScrollStory, { type StoryCodeLine, type StoryStep } from "./ScrollStory";

/**
 * Chapter 7.1: the action potential scrubbed by scroll. Above, a neuron whose
 * synapses fire, whose soma integrates and whose axon carries the spike;
 * below, the membrane voltage trace drawn in step: rest, summation, threshold,
 * Na⁺ upstroke, K⁺ repolarization and undershoot, propagation.
 */

const NAVY = "var(--color-primary)";
const BRICK = "var(--color-brand)";
const MUTED = "var(--color-text-muted)";

/** Membrane voltage (mV) to plot y. */
const vy = (v: number) => 212 + (40 - v) * (156 / 120);
const AX = 110; // neuron axis y
const AXON_START = 146;
const AXON_END = 500;

/** The voltage trace, in segments drawn one after another. */
const SEG: string[] = [
  `M 60 ${vy(-70)} L 140 ${vy(-70)}`,
  `M 140 ${vy(-70)} C 148 ${vy(-63)} 156 ${vy(-63)} 168 ${vy(-66)} S 182 ${vy(-68)} 186 ${vy(-67)} C 192 ${vy(-59)} 202 ${vy(-59)} 212 ${vy(-61)} S 222 ${vy(-63)} 226 ${vy(-62)}`,
  `M 226 ${vy(-62)} C 232 ${vy(-58)} 236 ${vy(-56)} 240 ${vy(-55)}`,
  `M 240 ${vy(-55)} C 248 ${vy(-30)} 254 ${vy(30)} 262 ${vy(40)}`,
  `M 262 ${vy(40)} C 272 ${vy(30)} 282 ${vy(-60)} 298 ${vy(-80)} C 316 ${vy(-84)} 336 ${vy(-74)} 360 ${vy(-70)}`,
  `M 360 ${vy(-70)} L 560 ${vy(-70)}`,
];

const SYN: [number, number][] = [[34, 64], [24, 110], [34, 156]];

const TEXT: Record<"en" | "pt", { aria: string; steps: StoryStep[]; code: StoryCodeLine[]; note: string; threshold: string; rest: string; time: string }> = {
  en: {
    aria: "Animation of an action potential: inputs sum at the soma, the membrane crosses threshold, spikes and the spike travels down the axon",
    steps: [
      ["01", "At rest: −70 mV", "Leak channels and the Na⁺/K⁺ pump keep the inside of the neuron about 70 mV more negative than the outside."],
      ["02", "Inputs add up", "Synapses on the dendrites nudge the voltage up. Each input alone is small and fades; arriving close together, they sum."],
      ["03", "Threshold crossed", "When the sum reaches about −55 mV at the axon hillock, voltage-gated Na⁺ channels start to open. There is no going back."],
      ["04", "Na⁺ rushes in: the spike", "Na⁺ floods in and the voltage shoots to about +40 mV in under a millisecond. Every spike of a neuron has the same height."],
      ["05", "K⁺ flows out: reset", "Na⁺ channels inactivate and K⁺ channels open. K⁺ leaves, the voltage falls, briefly undershoots below rest, then recovers."],
      ["06", "The spike travels", "The spike regenerates along the axon without shrinking — a digital signal. Behind it, the refractory zone keeps it moving one way."],
    ],
    code: [
      ["v = V_REST", "# -70 mV"],
      ["v += sum(w * x for w, x in inputs)", "# integrate"],
      ["if v >= V_THRESH:", "# -55 mV"],
      ["    emit_spike()", "# Na+ in, +40 mV"],
      ["    v = V_RESET", "# K+ out, undershoot"],
      ["axon.propagate(spike)", "# all-or-none"],
    ],
    note: "An integrate-and-fire sketch; the spike's real shape comes from Hodgkin–Huxley dynamics. The whole spike lasts about 1–2 ms.",
    threshold: "threshold",
    rest: "rest",
    time: "time →",
  },
  pt: {
    aria: "Animação de um potencial de ação: as entradas somam no soma, a membrana cruza o limiar, dispara e o spike percorre o axônio",
    steps: [
      ["01", "Em repouso: −70 mV", "Canais de vazamento e a bomba de Na⁺/K⁺ mantêm o interior do neurônio cerca de 70 mV mais negativo que o exterior."],
      ["02", "As entradas somam", "Sinapses nos dendritos empurram a voltagem para cima. Cada entrada sozinha é pequena e se dissipa; chegando juntas, elas somam."],
      ["03", "Limiar cruzado", "Quando a soma chega a cerca de −55 mV no cone de implantação, canais de Na⁺ dependentes de voltagem começam a abrir. Não há volta."],
      ["04", "O Na⁺ entra: o spike", "O Na⁺ invade a célula e a voltagem sobe a cerca de +40 mV em menos de um milissegundo. Todo spike de um neurônio tem a mesma altura."],
      ["05", "O K⁺ sai: reset", "Os canais de Na⁺ inativam e os de K⁺ abrem. O K⁺ sai, a voltagem cai, passa um pouco abaixo do repouso e depois se recupera."],
      ["06", "O spike viaja", "O spike se regenera ao longo do axônio sem encolher — um sinal digital. Atrás dele, a zona refratária faz com que siga num só sentido."],
    ],
    code: [
      ["v = V_REST", "# -70 mV"],
      ["v += sum(w * x for w, x in inputs)", "# integra"],
      ["if v >= V_THRESH:", "# -55 mV"],
      ["    emit_spike()", "# Na+ entra, +40 mV"],
      ["    v = V_RESET", "# K+ sai, undershoot"],
      ["axon.propagate(spike)", "# tudo ou nada"],
    ],
    note: "Um esboço de integra-e-dispara; a forma real do spike vem da dinâmica de Hodgkin–Huxley. O spike inteiro dura cerca de 1–2 ms.",
    threshold: "limiar",
    rest: "repouso",
    time: "tempo →",
  },
};

function build(q: (s: string) => Element[]): gsap.core.Timeline {
  const seg = q(".nr-seg");
  const syn = q(".nr-syn");
  gsap.set(seg, { strokeDashoffset: 1, opacity: 0 });
  gsap.set([q(".nr-glow"), q(".nr-hill"), q(".nr-na"), q(".nr-k"), q(".nr-spike"), q(".nr-refr"), q(".nr-term-on")], { opacity: 0 });
  gsap.set(q(".nr-spike"), { x: 0 });
  gsap.set(q(".nr-refr"), { x: 0 });

  const flash = (el: Element, at: number) =>
    tl.to(el, { scale: 1.8, transformOrigin: "50% 50%", duration: 0.15 }, at).to(el, { scale: 1, duration: 0.25 }, at + 0.15);

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  // each trace segment becomes visible only when it starts drawing
  [0, 1.1, 2.4, 3.15, 3.95, 5.0].forEach((at, k) => tl.set(seg[k]!, { opacity: 1 }, at));
  // 1 — rest
  tl.to(seg[0]!, { strokeDashoffset: 0, duration: 0.8, ease: "none" }, 0);
  // 2 — two inputs sum
  flash(syn[0]!, 1.0);
  flash(syn[1]!, 1.5);
  tl.to(seg[1]!, { strokeDashoffset: 0, duration: 1.0, ease: "none" }, 1.1).to(q(".nr-glow"), { opacity: 0.4, duration: 0.6 }, 1.3);
  // 3 — third input reaches threshold
  flash(syn[2]!, 2.3);
  tl.to(seg[2]!, { strokeDashoffset: 0, duration: 0.5, ease: "none" }, 2.4)
    .to(q(".nr-glow"), { opacity: 1, duration: 0.3 }, 2.5)
    .to(q(".nr-hill"), { opacity: 1, duration: 0.2 }, 2.8);
  // 4 — Na⁺ in, upstroke
  tl.to(q(".nr-na"), { opacity: 1, duration: 0.2 }, 3.1).to(seg[3]!, { strokeDashoffset: 0, duration: 0.6, ease: "none" }, 3.15);
  // 5 — K⁺ out, repolarization and undershoot
  tl.to(q(".nr-na"), { opacity: 0, duration: 0.2 }, 3.9)
    .to(q(".nr-k"), { opacity: 1, duration: 0.2 }, 3.9)
    .to(seg[4]!, { strokeDashoffset: 0, duration: 0.85, ease: "none" }, 3.95)
    .to([q(".nr-glow"), q(".nr-hill")], { opacity: 0, duration: 0.4 }, 4.3);
  // 6 — propagation along the axon
  tl.to(q(".nr-k"), { opacity: 0, duration: 0.2 }, 4.9)
    .to([q(".nr-spike"), q(".nr-refr")], { opacity: 1, duration: 0.1 }, 5.0)
    .to(q(".nr-spike"), { x: AXON_END - AXON_START, duration: 1.0, ease: "none" }, 5.0)
    .to(q(".nr-refr"), { x: AXON_END - AXON_START - 34, duration: 1.0, ease: "none" }, 5.0)
    .to(seg[5]!, { strokeDashoffset: 0, duration: 1.0, ease: "none" }, 5.0)
    .to([q(".nr-spike"), q(".nr-refr")], { opacity: 0, duration: 0.15 }, 6.0)
    .to(q(".nr-term-on"), { opacity: 1, duration: 0.15 }, 6.0)
    .to({}, { duration: 0.3 }, 6.15);
  return tl;
}

/** The action-potential figure for chapter 7.1. */
export default function NeuronScroll({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];

  return (
    <ScrollStory aria={t.aria} steps={t.steps} code={t.code} note={t.note} stops={[0.85, 2.15, 3.0, 3.8, 4.85, 6.45]} viewBox="0 0 600 420" build={build}>
      {/* neuron: dendrites with synapses, soma, hillock, axon, terminals */}
      {SYN.map(([x, y], k) => (
        <g key={`d${k}`}>
          <line x1={x} y1={y} x2={100} y2={AX} stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
          <circle className="nr-syn" cx={x} cy={y} r={6} fill={BRICK} />
        </g>
      ))}
      <circle className="nr-glow" cx={100} cy={AX} r={36} fill={BRICK} fillOpacity={0.18} />
      <circle cx={100} cy={AX} r={24} fill={NAVY} />
      <path d={`M 122 ${AX - 10} L ${AXON_START} ${AX - 4} L ${AXON_START} ${AX + 4} L 122 ${AX + 10} Z`} fill={NAVY} />
      <path className="nr-hill" d={`M 122 ${AX - 10} L ${AXON_START} ${AX - 4} L ${AXON_START} ${AX + 4} L 122 ${AX + 10} Z`} fill={BRICK} />
      <line x1={AXON_START} y1={AX} x2={AXON_END} y2={AX} stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
      {[[540, 78], [552, AX], [540, 142]].map(([x, y], k) => (
        <g key={`tm${k}`}>
          <line x1={AXON_END} y1={AX} x2={x} y2={y} stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
          <circle cx={x} cy={y} r={7} fill={NAVY} />
          <circle className="nr-term-on" cx={x} cy={y} r={7} fill={BRICK} />
        </g>
      ))}
      {/* refractory wake and the travelling spike */}
      <rect className="nr-refr" x={AXON_START} y={AX - 5} width={30} height={10} rx={5} fill={MUTED} fillOpacity={0.6} />
      <circle className="nr-spike" cx={AXON_START} cy={AX} r={9} fill={BRICK} />
      {/* ions */}
      <g className="nr-na" fontSize={13} fontWeight={700} fill={BRICK}>
        <text x={160} y={62}>Na⁺</text>
        <path d={`M 172 70 L 172 ${AX - 12}`} stroke={BRICK} strokeWidth={2.5} markerEnd="url(#nr-arrow)" />
      </g>
      <g className="nr-k" fontSize={13} fontWeight={700} fill={NAVY}>
        <path d={`M 172 ${AX + 12} L 172 ${AX + 48}`} stroke={NAVY} strokeWidth={2.5} markerEnd="url(#nr-arrow-k)" />
        <text x={182} y={AX + 46}>K⁺</text>
      </g>
      <defs>
        <marker id="nr-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={BRICK} />
        </marker>
        <marker id="nr-arrow-k" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={NAVY} />
        </marker>
      </defs>

      {/* voltage plot */}
      <line x1={60} y1={vy(40)} x2={60} y2={vy(-85)} stroke={MUTED} strokeOpacity={0.5} strokeWidth={1.5} />
      {[40, 0, -55, -70].map((v) => (
        <text key={`v${v}`} x={52} y={vy(v)} textAnchor="end" dominantBaseline="central" fontSize={11} fill={MUTED}>
          {v > 0 ? `+${v}` : v === 0 ? "0" : `−${-v}`}
        </text>
      ))}
      <text x={52} y={vy(40) - 16} textAnchor="end" fontSize={11} fill={MUTED}>mV</text>
      <line x1={60} y1={vy(-55)} x2={560} y2={vy(-55)} stroke={BRICK} strokeOpacity={0.7} strokeWidth={1.5} strokeDasharray="5 5" />
      <text x={560} y={vy(-55) - 7} textAnchor="end" fontSize={11} fill={BRICK}>{t.threshold}</text>
      <line x1={60} y1={vy(-70)} x2={560} y2={vy(-70)} stroke={MUTED} strokeOpacity={0.35} strokeWidth={1} />
      <text x={560} y={vy(-70) + 15} textAnchor="end" fontSize={11} fill={MUTED}>{t.rest}</text>
      <text x={560} y={vy(-85) + 18} textAnchor="end" fontSize={11} fill={MUTED}>{t.time}</text>
      {SEG.map((d, k) => (
        <path key={`s${k}`} className="nr-seg" d={d} pathLength={1} strokeDasharray={1} stroke={NAVY} strokeWidth={3} fill="none" strokeLinecap="butt" strokeLinejoin="round" />
      ))}
    </ScrollStory>
  );
}
