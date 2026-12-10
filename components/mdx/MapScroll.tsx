"use client";

import gsap from "gsap";
import ScrollStory, { type StoryCodeLine, type StoryStep } from "./ScrollStory";

/**
 * Chapter 0.3: the curriculum's dependency graph assembled by scroll —
 * orientation, the core (1 → 2), the hub fanning out to the modules, the
 * recommended 3 → 7 link, the capstone, and one reading path highlighted.
 */

const NAVY = "var(--color-primary)";
const BRICK = "var(--color-brand)";
const MUTED = "var(--color-text-muted)";

const NW = 104;
const NH = 44;
const POS: [number, number][] = [
  [300, 40], [300, 112], [300, 186],
  [72, 276], [186, 276], [300, 276], [414, 276], [528, 276],
  [300, 376],
];
const MODULES = [3, 4, 5, 6, 7];
const DATA_PATH = [0, 2, 6, 8];

const LABELS = {
  en: ["Orientation", "Infrastructure", "Genetic code", "Regulation", "Signaling", "Virology", "Variation", "Neuroscience", "Stats & ML"],
  pt: ["Orientação", "Infraestrutura", "Código genético", "Regulação", "Sinalização", "Virologia", "Variação", "Neurociência", "Estatística e ML"],
};

const TEXT: Record<"en" | "pt", { aria: string; steps: StoryStep[]; code: StoryCodeLine[]; note: string; core: string; modules: string; capstone: string }> = {
  en: {
    aria: "Animation of the curriculum map: how the nine parts depend on each other",
    steps: [
      ["01", "Start with the why", "Part 0 is orientation: the gap between software and biology, how the site works, and this map. Under thirty minutes."],
      ["02", "The core, in order", "Parts 1 and 2 are prerequisites for everything else — the cell as a system, then the genetic code. Read them in order."],
      ["03", "The hub fans out", "Part 2 is the hub. After it, Parts 3 to 7 are modules: regulation, signaling, virology, variation, neuroscience — in any order."],
      ["04", "One recommended link", "Part 7 is easier after Part 3: gene regulation in neurons is the same idea as gene regulation everywhere."],
      ["05", "The capstone", "Part 8 — statistics and machine learning applied to biology — needs the rest: the methods only make sense once you know what is being measured."],
      ["06", "Pick a path", "You don't have to read everything. A data scientist might go 0 → 2 → 6 → 8; the home page and the chapter index suggest a path per profile."],
    ],
    code: [
      ["read(part[0])", "# orientation"],
      ["core = [part[1], part[2]]", "# in order"],
      ["modules = part[3:8]", "# any order"],
      ["part[7].after(part[3])", "# recommended"],
      ["part[8].requires(core + modules)", "# capstone"],
      ['path = PATHS["data"]', "# 0 → 2 → 6 → 8"],
    ],
    note: "The same dependency graph is written out in text just below.",
    core: "core",
    modules: "modules",
    capstone: "capstone",
  },
  pt: {
    aria: "Animação do mapa do currículo: como as nove partes dependem umas das outras",
    steps: [
      ["01", "Comece pelo porquê", "A Parte 0 é orientação: a distância entre software e biologia, como o site funciona e este mapa. Menos de trinta minutos."],
      ["02", "O núcleo, em ordem", "As Partes 1 e 2 são pré-requisito de tudo — a célula como sistema e depois o código genético. Leia em ordem."],
      ["03", "O hub se abre", "A Parte 2 é o hub. Depois dela, as Partes 3 a 7 são módulos: regulação, sinalização, virologia, variação, neurociência — em qualquer ordem."],
      ["04", "Uma ligação recomendada", "A Parte 7 fica mais fácil depois da Parte 3: a regulação gênica nos neurônios é a mesma ideia de regulação gênica em todo lugar."],
      ["05", "O fechamento", "A Parte 8 — estatística e machine learning aplicados à biologia — precisa do resto: os métodos só fazem sentido quando você sabe o que está sendo medido."],
      ["06", "Escolha uma trilha", "Você não precisa ler tudo. Um cientista de dados pode seguir 0 → 2 → 6 → 8; a página inicial e o índice de capítulos sugerem uma trilha por perfil."],
    ],
    code: [
      ["read(part[0])", "# orientação"],
      ["core = [part[1], part[2]]", "# em ordem"],
      ["modules = part[3:8]", "# qualquer ordem"],
      ["part[7].after(part[3])", "# recomendado"],
      ["part[8].requires(core + modules)", "# fechamento"],
      ['path = PATHS["data"]', "# 0 → 2 → 6 → 8"],
    ],
    note: "O mesmo grafo de dependências aparece em texto logo abaixo.",
    core: "núcleo",
    modules: "módulos",
    capstone: "fechamento",
  },
};

const top = (i: number) => [POS[i]![0], POS[i]![1] - NH / 2] as const;
const bottom = (i: number) => [POS[i]![0], POS[i]![1] + NH / 2] as const;
const edge = (a: number, b: number) => {
  const [x1, y1] = bottom(a);
  const [x2, y2] = top(b);
  const my = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
};
const EDGES: [number, number, string][] = [
  [0, 1, "mp-e1"],
  [1, 2, "mp-e2"],
  ...MODULES.map((m): [number, number, string] => [2, m, "mp-e3"]),
  ...MODULES.map((m): [number, number, string] => [m, 8, "mp-e5"]),
];
const LINK_3_7 = `M ${POS[3]![0]} ${POS[3]![1] + NH / 2} C ${POS[3]![0]} 340 ${POS[7]![0]} 340 ${POS[7]![0]} ${POS[7]![1] + NH / 2}`;

function build(q: (s: string) => Element[]): gsap.core.Timeline {
  const fills = q(".mp-fill");
  const ftexts = q(".mp-ftext");
  gsap.set(q(".mp-edge"), { strokeDashoffset: 1, opacity: 0 });
  gsap.set([...fills, ...ftexts, ...q(".mp-tag"), ...q(".mp-ring"), ...q(".mp-order")], { opacity: 0 });

  const draw = (sel: string, at: number, d = 0.5) =>
    tl.set(q(sel), { opacity: 1 }, at).to(q(sel), { strokeDashoffset: 0, duration: d, stagger: 0.06 }, at);
  const on = (i: number, at: number) => tl.to([fills[i]!, ftexts[i]!], { opacity: 1, duration: 0.25 }, at);

  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  // 1 — orientation
  on(0, 0.2);
  tl.to({}, { duration: 0.6 }, 0.4);
  // 2 — core
  draw(".mp-e1", 1.1, 0.35);
  on(1, 1.4);
  draw(".mp-e2", 1.6, 0.35);
  on(2, 1.9);
  tl.to(q(".mp-tag-core"), { opacity: 1, duration: 0.3 }, 1.9);
  // 3 — hub to modules
  draw(".mp-e3", 2.3, 0.5);
  MODULES.forEach((m, k) => on(m, 2.6 + k * 0.06));
  tl.to(q(".mp-tag-mod"), { opacity: 1, duration: 0.3 }, 2.9);
  // 4 — 3 → 7
  draw(".mp-e4", 3.5, 0.6);
  // 5 — capstone
  draw(".mp-e5", 4.4, 0.5);
  on(8, 4.9);
  tl.to(q(".mp-tag-cap"), { opacity: 1, duration: 0.3 }, 5.0);
  // 6 — one reading path
  tl.to(q(".mp-ring"), { opacity: 1, duration: 0.25, stagger: 0.15 }, 5.5)
    .to(q(".mp-order"), { opacity: 1, duration: 0.25, stagger: 0.15 }, 5.6)
    .to({}, { duration: 0.4 }, 6.2);
  return tl;
}

/** The curriculum-map figure for chapter 0.3. */
export default function MapScroll({ locale = "en" }: { locale?: string }) {
  const lang = locale === "pt" ? "pt" : "en";
  const t = TEXT[lang];
  const labels = LABELS[lang];

  return (
    <ScrollStory aria={t.aria} steps={t.steps} code={t.code} note={t.note} stops={[1.0, 2.2, 3.3, 4.2, 5.3, 6.6]} viewBox="0 0 600 420" build={build}>
      {EDGES.map(([a, b, cls]) => (
        <path key={`${a}-${b}`} className={`mp-edge ${cls}`} d={edge(a, b)} pathLength={1} strokeDasharray={1} stroke={NAVY} strokeOpacity={0.45} strokeWidth={2} fill="none" />
      ))}
      <path className="mp-edge mp-e4" d={LINK_3_7} pathLength={1} strokeDasharray={1} stroke={BRICK} strokeWidth={2} fill="none" />

      {POS.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - NW / 2} y={y - NH / 2} width={NW} height={NH} rx={NH / 2} fill="var(--color-surface)" stroke={NAVY} strokeOpacity={0.35} strokeWidth={1.5} />
          <g className="mp-fill">
            <rect x={x - NW / 2} y={y - NH / 2} width={NW} height={NH} rx={NH / 2} fill={NAVY} />
          </g>
          <rect className="mp-ring" x={x - NW / 2 - 5} y={y - NH / 2 - 5} width={NW + 10} height={NH + 10} rx={(NH + 10) / 2} fill="none" stroke={BRICK} strokeWidth={3} opacity={DATA_PATH.includes(i) ? undefined : 0} style={DATA_PATH.includes(i) ? undefined : { display: "none" }} />
          <text x={x} y={y - 6} textAnchor="middle" dominantBaseline="central" fontSize={15} fontWeight={700} fill="var(--color-text-muted)" className="mp-num">
            {i}
          </text>
          <text x={x} y={y + 9} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600} fill="var(--color-text-muted)">
            {labels[i]}
          </text>
        </g>
      ))}
      {/* text drawn again on top of the fills, in the on-primary colour */}
      {POS.map(([x, y], i) => (
        <g key={`on${i}`} className="mp-ftext" style={{ pointerEvents: "none" }}>
          <text x={x} y={y - 6} textAnchor="middle" dominantBaseline="central" fontSize={15} fontWeight={700} fill="var(--color-on-primary)">
            {i}
          </text>
          <text x={x} y={y + 9} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600} fill="var(--color-on-primary)">
            {labels[i]}
          </text>
        </g>
      ))}
      {DATA_PATH.map((i, k) => (
        <g key={`o${i}`} className="mp-order">
          <circle cx={POS[i]![0] + NW / 2 + 2} cy={POS[i]![1] - NH / 2 + 2} r={11} fill={BRICK} />
          <text x={POS[i]![0] + NW / 2 + 2} y={POS[i]![1] - NH / 2 + 2} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={700} fill="#FFFFFF">
            {k + 1}
          </text>
        </g>
      ))}

      <text className="mp-tag mp-tag-core" x={POS[1]![0] - NW / 2 - 14} y={(POS[1]![1] + POS[2]![1]) / 2} textAnchor="end" dominantBaseline="central" fontSize={13} fontWeight={700} fill={MUTED}>
        {t.core}
      </text>
      <text className="mp-tag mp-tag-mod" x={POS[3]![0] - NW / 2} y={POS[3]![1] - NH / 2 - 12} fontSize={13} fontWeight={700} fill={MUTED}>
        {t.modules}
      </text>
      <text className="mp-tag mp-tag-cap" x={POS[8]![0] + NW / 2 + 14} y={POS[8]![1]} dominantBaseline="central" fontSize={13} fontWeight={700} fill={MUTED}>
        {t.capstone}
      </text>
    </ScrollStory>
  );
}
