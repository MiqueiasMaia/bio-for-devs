"use client";

import gsap from "gsap";
import ScrollStory, { type StoryCodeLine, type StoryStep } from "./ScrollStory";

/**
 * Chapter 4.2: the MAPK/ERK cascade scrubbed by scroll. A growth factor binds
 * its receptor, RAS switches on, and activation fans out RAF → MEK → ERK, each
 * tier activating more molecules than the last, until ERK reaches the nucleus.
 * The tree is schematic (1→2→4→8); the side counts give the real orders of magnitude.
 */

const NAVY = "var(--color-primary)";
const BRICK = "var(--color-brand)";
const MUTED = "var(--color-text-muted)";
const SURFACE = "var(--color-surface)";

interface Tier {
  name: string;
  y: number;
  r: number;
  xs: number[];
  count: string;
}
const TIERS: Tier[] = [
  { name: "RAS", y: 168, r: 15, xs: [300], count: "1" },
  { name: "RAF", y: 222, r: 13, xs: [220, 380], count: "~10" },
  { name: "MEK", y: 276, r: 11, xs: [180, 260, 340, 420], count: "~100" },
  { name: "ERK", y: 330, r: 9, xs: [160, 200, 240, 280, 320, 360, 400, 440], count: "1,000+" },
];
const RECEPTOR_Y = 132;
const GENES = [230, 300, 370];

const TEXT: Record<"en" | "pt", { aria: string; steps: StoryStep[]; code: StoryCodeLine[]; note: string; nucleus: string; molecules: string }> = {
  en: {
    aria: "Animation of the MAPK/ERK signaling cascade, from a receptor at the membrane to genes in the nucleus",
    steps: [
      ["01", "A signal arrives", "A growth factor binds its receptor (an RTK). The receptor pairs up and phosphorylates its own tails — the message is now inside the cell."],
      ["02", "RAS switches on", "Adaptor proteins load RAS with GTP. RAS is a molecular switch: while it holds GTP, it stays on and passes the signal down."],
      ["03", "RAF: the first kinase", "Active RAS turns on RAF. Each kinase adds phosphate groups to the next protein — phosphorylation is the cascade's on-switch."],
      ["04", "MEK: amplification", "Each RAF phosphorylates many MEK molecules. One step down, the signal is already an order of magnitude larger."],
      ["05", "ERK: thousands active", "Each MEK activates many ERK molecules. One receptor event ends up as thousands of active ERK within minutes."],
      ["06", "Into the nucleus", "ERK enters the nucleus and phosphorylates transcription factors. Genes for growth and division switch on."],
    ],
    code: [
      ['bus.publish("EGF", to=receptor)', "# ligand binds"],
      ['ras.state = "GTP"', "# switch on"],
      ["raf = [phosphorylate(t) for t in ras.targets]", ""],
      ["mek = fan_out(raf)", "# ×10"],
      ["erk = fan_out(mek)", "# ×1,000"],
      ["nucleus.transcribe(erk.targets)", "# genes on"],
    ],
    note: "Schematic: the tree doubles per tier; the numbers on the right are the real orders of magnitude.",
    nucleus: "nucleus",
    molecules: "molecules",
  },
  pt: {
    aria: "Animação da cascata de sinalização MAPK/ERK, do receptor na membrana aos genes no núcleo",
    steps: [
      ["01", "Chega um sinal", "Um fator de crescimento se liga ao seu receptor (um RTK). O receptor forma um par e fosforila as próprias caudas — a mensagem agora está dentro da célula."],
      ["02", "O RAS liga", "Proteínas adaptadoras carregam o RAS com GTP. O RAS é um interruptor molecular: enquanto segura o GTP, fica ligado e passa o sinal adiante."],
      ["03", "RAF: a primeira quinase", "O RAS ativo liga o RAF. Cada quinase adiciona grupos fosfato à próxima proteína — a fosforilação é o botão de ligar da cascata."],
      ["04", "MEK: amplificação", "Cada RAF fosforila muitas moléculas de MEK. Um degrau abaixo, o sinal já é uma ordem de grandeza maior."],
      ["05", "ERK: milhares ativos", "Cada MEK ativa muitas moléculas de ERK. Um único evento no receptor vira milhares de ERK ativos em minutos."],
      ["06", "Para dentro do núcleo", "O ERK entra no núcleo e fosforila fatores de transcrição. Genes de crescimento e divisão são ligados."],
    ],
    code: [
      ['bus.publish("EGF", to=receptor)', "# ligante se liga"],
      ['ras.state = "GTP"', "# liga"],
      ["raf = [phosphorylate(t) for t in ras.targets]", ""],
      ["mek = fan_out(raf)", "# ×10"],
      ["erk = fan_out(mek)", "# ×1.000"],
      ["nucleus.transcribe(erk.targets)", "# genes ligados"],
    ],
    note: "Esquemático: a árvore dobra a cada nível; os números à direita são as ordens de grandeza reais.",
    nucleus: "núcleo",
    molecules: "moléculas",
  },
};

/** Index of the parent node in the tier above. */
const parent = (tier: number, i: number) => (tier === 0 ? 0 : Math.floor(i / 2));

function build(q: (s: string) => Element[]): gsap.core.Timeline {
  gsap.set(q(".sg-edge"), { strokeDashoffset: 1 });
  gsap.set([q(".sg-on"), q(".sg-p"), q(".sg-count"), q(".sg-gtp"), q(".sg-rp"), q(".sg-pulse"), q(".sg-gene-on")], { opacity: 0 });
  gsap.set(q(".sg-ligand"), { y: -46 });

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  // 1 — ligand binds, receptor autophosphorylates
  tl.to(q(".sg-ligand"), { y: 0, duration: 0.7 }, 0.1)
    .to(q(".sg-rp"), { opacity: 1, duration: 0.2, stagger: 0.15 }, 0.9);
  // 2 — RAS loads GTP
  tl.to(q(".sg-edge-0"), { strokeDashoffset: 0, duration: 0.4 }, 1.5)
    .to(q(".sg-on-0"), { opacity: 1, duration: 0.3 }, 1.8)
    .to(q(".sg-gtp"), { opacity: 1, duration: 0.3 }, 2.0)
    .to(q(".sg-count-0"), { opacity: 1, duration: 0.3 }, 2.0);
  // 3–5 — RAF, MEK, ERK: edges draw, nodes switch on, phosphates appear
  [1, 2, 3].forEach((tier) => {
    const at = 1.4 + tier * 1.05 + (tier === 3 ? 0.05 : 0);
    tl.to(q(`.sg-edge-${tier}`), { strokeDashoffset: 0, duration: 0.45, stagger: 0.04 }, at)
      .to(q(`.sg-on-${tier}`), { opacity: 1, duration: 0.25, stagger: 0.04 }, at + 0.35)
      .to(q(`.sg-p-${tier}`), { opacity: 1, duration: 0.2, stagger: 0.04 }, at + 0.5)
      .to(q(`.sg-count-${tier}`), { opacity: 1, duration: 0.3 }, at + 0.5);
  });
  // 6 — ERK into the nucleus, genes switch on
  tl.to(q(".sg-pulse"), { opacity: 1, duration: 0.15, stagger: 0.08 }, 5.7)
    .to(q(".sg-pulse"), { y: 38, duration: 0.6, stagger: 0.08 }, 5.75)
    .to(q(".sg-pulse"), { opacity: 0, duration: 0.2, stagger: 0.08 }, 6.3)
    .to(q(".sg-gene-on"), { opacity: 1, duration: 0.3, stagger: 0.12 }, 6.4)
    .to({}, { duration: 0.3 }, 6.9);
  return tl;
}

/** The signaling-cascade figure for chapter 4.2. */
export default function SignalingScroll({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];

  return (
    <ScrollStory aria={t.aria} steps={t.steps} code={t.code} note={t.note} stops={[1.4, 2.4, 3.35, 4.4, 5.6, 7.2]} viewBox="0 0 600 420" build={build}>
      {/* membrane */}
      <rect x={30} y={98} width={540} height={20} rx={4} fill={NAVY} fillOpacity={0.08} />
      <line x1={30} x2={570} y1={98} y2={98} stroke={NAVY} strokeOpacity={0.35} strokeWidth={2} />
      <line x1={30} x2={570} y1={118} y2={118} stroke={NAVY} strokeOpacity={0.35} strokeWidth={2} />

      {/* receptor dimer and its phosphorylated tails */}
      <rect x={283} y={70} width={14} height={66} rx={7} fill={NAVY} />
      <rect x={303} y={70} width={14} height={66} rx={7} fill={NAVY} />
      <circle className="sg-rp" cx={282} cy={RECEPTOR_Y} r={5} fill={BRICK} />
      <circle className="sg-rp" cx={318} cy={RECEPTOR_Y} r={5} fill={BRICK} />
      <text x={330} y={84} fontSize={12} fill={MUTED}>RTK</text>

      {/* ligand */}
      <circle className="sg-ligand" cx={300} cy={58} r={11} fill={BRICK} />
      <text x={318} y={40} fontSize={12} fill={MUTED}>EGF</text>

      {/* edges, drawn as activation passes */}
      {TIERS.map((tier, k) =>
        tier.xs.map((x, i) => {
          const from = k === 0 ? { x: 300, y: RECEPTOR_Y + 6 } : { x: TIERS[k - 1]!.xs[parent(k, i)]!, y: TIERS[k - 1]!.y + TIERS[k - 1]!.r };
          return (
            <line
              key={`e${k}-${i}`}
              className={`sg-edge sg-edge-${k}`}
              x1={from.x}
              y1={from.y}
              x2={x}
              y2={tier.y - tier.r}
              pathLength={1}
              strokeDasharray={1}
              stroke={BRICK}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          );
        }),
      )}

      {/* nodes: outline when off, filled when on, brick phosphate when phosphorylated */}
      {TIERS.map((tier, k) =>
        tier.xs.map((x, i) => (
          <g key={`n${k}-${i}`}>
            <circle cx={x} cy={tier.y} r={tier.r} fill={SURFACE} stroke={NAVY} strokeWidth={2} />
            <circle className={`sg-on sg-on-${k}`} cx={x} cy={tier.y} r={tier.r} fill={NAVY} />
            {k > 0 && <circle className={`sg-p sg-p-${k}`} cx={x + tier.r * 0.8} cy={tier.y - tier.r * 0.8} r={4} fill={BRICK} />}
          </g>
        )),
      )}
      <text className="sg-gtp" x={322} y={172} fontSize={12} fontWeight={700} fill={BRICK}>GTP</text>

      {/* tier names and orders of magnitude */}
      {TIERS.map((tier, k) => (
        <g key={`l${k}`}>
          <text x={60} y={tier.y + 5} fontSize={15} fontWeight={700} fill={NAVY}>{tier.name}</text>
          <text className={`sg-count sg-count-${k}`} x={540} y={tier.y + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={BRICK}>{tier.count}</text>
        </g>
      ))}
      <text x={540} y={150} textAnchor="end" fontSize={11} fill={MUTED}>{t.molecules}</text>

      {/* nucleus with three genes */}
      <rect x={120} y={366} width={360} height={44} rx={22} fill="none" stroke={NAVY} strokeWidth={2} strokeDasharray="6 5" />
      <text x={138} y={392} fontSize={12} fill={MUTED}>{t.nucleus}</text>
      {GENES.map((x) => (
        <g key={`g${x}`}>
          <rect x={x - 22} y={382} width={44} height={12} rx={6} fill={NAVY} fillOpacity={0.15} />
          <rect className="sg-gene-on" x={x - 22} y={382} width={44} height={12} rx={6} fill={BRICK} />
        </g>
      ))}
      {[200, 280, 320, 400].map((x) => (
        <circle key={`pl${x}`} className="sg-pulse" cx={x} cy={338} r={5} fill={BRICK} />
      ))}
    </ScrollStory>
  );
}
