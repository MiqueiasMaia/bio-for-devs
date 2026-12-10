"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A real protein you can turn: trypsin (PDB 1GBT) in the Mol* viewer, with
 * three ways of looking at it (fold, surface, active site).
 *
 * The Mol* viewer is large (~5 MB), so it is served from this site
 * (public/vendor/molstar, copied by scripts/copy-molstar.mjs) and loaded only
 * when the figure comes near the viewport. Colours follow the light/dark theme.
 */

type View = "fold" | "surface" | "site";
type Locale = "en" | "pt";

interface MvsNode {
  component(p: { selector: unknown }): MvsNode;
  representation(p: { type: string }): MvsNode;
  color(p: { color: string }): MvsNode;
  label(p: { text: string }): MvsNode;
  focus(p: { radius_extent?: number }): MvsNode;
  download(p: { url: string }): MvsNode;
  parse(p: { format: string }): MvsNode;
  modelStructure(): MvsNode;
  canvas(p: { background_color: string }): MvsNode;
}
interface MvsBuilder extends MvsNode {
  getState(): unknown;
}
interface MolstarViewer {
  loadMvsData(data: string, format: "mvsj", options: object): Promise<void>;
  dispose?: () => void;
}
interface MolstarGlobal {
  Viewer: { create(el: HTMLElement, options: object): Promise<MolstarViewer> };
  PluginExtensions: {
    mvs: { MVSData: { createBuilder(): MvsBuilder; toMVSJ(state: unknown): string } };
  };
}

const BASE = "/vendor/molstar/";
let loading: Promise<MolstarGlobal> | null = null;

/** Loads molstar.css and molstar.js once per page. */
function loadMolstar(): Promise<MolstarGlobal> {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const w = window as unknown as { molstar?: MolstarGlobal };
    if (w.molstar) return resolve(w.molstar);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = BASE + "molstar.css";
    document.head.appendChild(link);
    const script = document.createElement("script");
    script.src = BASE + "molstar.js";
    script.async = true;
    script.onload = () => (w.molstar ? resolve(w.molstar) : reject(new Error("molstar missing")));
    script.onerror = () => {
      loading = null;
      reject(new Error("molstar failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

const TEXT: Record<
  Locale,
  {
    title: [string, string];
    lede: string;
    tabs: Record<View, string>;
    group: string;
    views: Record<View, { h: string; p: string; key: [string, string][] }>;
    dev: [string, string];
    source: string;
    hint: string;
    loadingViewer: string;
    loadingStructure: string;
    failed: string;
    aria: string;
  }
> = {
  en: {
    title: ["A protein you can ", "turn"],
    lede: "This is trypsin, a digestive enzyme that cuts other proteins. The structure is real, measured by X-ray crystallography. Drag to rotate, scroll or pinch to zoom.",
    tabs: { fold: "Fold", surface: "Surface", site: "Active site" },
    group: "Ways of looking at the protein",
    views: {
      fold: {
        h: "The fold",
        p: "One chain of 223 amino acids, folded into two barrels. Each ribbon is a stretch of backbone; the brick molecule is an inhibitor caught in the middle of the reaction.",
        key: [["navy", "protein chain"], ["brick", "bound inhibitor"]],
      },
      surface: {
        h: "The surface",
        p: "What another molecule actually meets. The inhibitor sits in a pocket on the surface — the same pocket where trypsin grips the protein it is about to cut.",
        key: [["soft", "molecular surface"], ["brick", "bound inhibitor"]],
      },
      site: {
        h: "The active site",
        p: "Three residues do the cutting: His57, Asp102 and Ser195. Ser195 attacks the bond; His57 and Asp102 pass protons to make it reactive. Here Ser195 is still bonded to the inhibitor.",
        key: [["navy", "catalytic triad"], ["brick", "bound inhibitor"]],
      },
    },
    dev: [
      "For developers.",
      "The sequence is the source code; this fold is what actually runs. Trypsin's job lives in three residues, far apart in the sequence and side by side in space — like functions from different files that only work when loaded together.",
    ],
    source: "Structure: PDB 1GBT, guanidinobenzoyl-trypsin, an acyl-enzyme intermediate. Viewer: Mol* 5.13.1.",
    hint: "Drag to rotate · scroll to zoom",
    loadingViewer: "Loading the 3D viewer…",
    loadingStructure: "Loading the structure…",
    failed: "The 3D viewer could not load.",
    aria: "3D view of trypsin",
  },
  pt: {
    title: ["Uma proteína que você pode ", "girar"],
    lede: "Esta é a tripsina, uma enzima digestiva que corta outras proteínas. A estrutura é real, medida por cristalografia de raios X. Arraste para girar; role ou faça pinça para dar zoom.",
    tabs: { fold: "Dobra", surface: "Superfície", site: "Sítio ativo" },
    group: "Formas de olhar a proteína",
    views: {
      fold: {
        h: "A dobra",
        p: "Uma cadeia de 223 aminoácidos, dobrada em dois barris. Cada fita é um trecho do esqueleto; a molécula em tijolo é um inibidor capturado no meio da reação.",
        key: [["navy", "cadeia da proteína"], ["brick", "inibidor ligado"]],
      },
      surface: {
        h: "A superfície",
        p: "O que outra molécula realmente encontra. O inibidor fica num bolso da superfície — o mesmo bolso onde a tripsina segura a proteína que vai cortar.",
        key: [["soft", "superfície molecular"], ["brick", "inibidor ligado"]],
      },
      site: {
        h: "O sítio ativo",
        p: "Três resíduos fazem o corte: His57, Asp102 e Ser195. A Ser195 ataca a ligação; His57 e Asp102 passam prótons para deixá-la reativa. Aqui a Ser195 ainda está ligada ao inibidor.",
        key: [["navy", "tríade catalítica"], ["brick", "inibidor ligado"]],
      },
    },
    dev: [
      "Para desenvolvedores.",
      "A sequência é o código-fonte; esta dobra é o que de fato roda. O trabalho da tripsina está em três resíduos, distantes na sequência e lado a lado no espaço — como funções de arquivos diferentes que só funcionam quando carregadas juntas.",
    ],
    source: "Estrutura: PDB 1GBT, guanidinobenzoil-tripsina, um intermediário acil-enzima. Visualizador: Mol* 5.13.1.",
    hint: "Arraste para girar · role para dar zoom",
    loadingViewer: "Carregando o visualizador 3D…",
    loadingStructure: "Carregando a estrutura…",
    failed: "Não foi possível carregar o visualizador 3D.",
    aria: "Visão 3D da tripsina",
  },
};

const isDark = () => document.documentElement.classList.contains("dark");

/** Colours for the Mol* scene (it needs literal hex, not CSS variables). */
function palette(dark: boolean) {
  return {
    bg: dark ? "#13294B" : "#FFFFFF",
    navy: dark ? "#DCE4F0" : "#13294B",
    soft: "#9FB3CF",
    dim: dark ? "#3A5480" : "#C9D3E1",
    brick: "#D64A1E",
  };
}

function buildState(M: MolstarGlobal, view: View, dark: boolean): string {
  const MVS = M.PluginExtensions.mvs.MVSData;
  const c = palette(dark);
  const b = MVS.createBuilder();
  b.canvas({ background_color: c.bg });
  const url = new URL("/structures/1GBT.cif", window.location.href).href;
  const s = b.download({ url }).parse({ format: "mmcif" }).modelStructure();
  const poly = s.component({ selector: "polymer" });
  const lig = s.component({ selector: { label_comp_id: "GBS" } });
  if (view === "fold") {
    poly.representation({ type: "cartoon" }).color({ color: c.navy });
    lig.representation({ type: "ball_and_stick" }).color({ color: c.brick });
    poly.focus({});
  } else if (view === "surface") {
    poly.representation({ type: "surface" }).color({ color: c.soft });
    lig.representation({ type: "ball_and_stick" }).color({ color: c.brick });
    poly.focus({});
  } else {
    poly.representation({ type: "cartoon" }).color({ color: c.dim });
    const triad = s.component({ selector: [{ auth_seq_id: 57 }, { auth_seq_id: 102 }, { auth_seq_id: 195 }] });
    const site = s.component({
      selector: [{ auth_seq_id: 57 }, { auth_seq_id: 102 }, { auth_seq_id: 195 }, { label_comp_id: "GBS" }],
    });
    triad.representation({ type: "ball_and_stick" }).color({ color: c.navy });
    lig.representation({ type: "ball_and_stick" }).color({ color: c.brick });
    s.component({ selector: { auth_seq_id: 57 } }).label({ text: "His57" });
    s.component({ selector: { auth_seq_id: 102 } }).label({ text: "Asp102" });
    s.component({ selector: { auth_seq_id: 195 } }).label({ text: "Ser195" });
    site.focus({ radius_extent: 6 });
  }
  return MVS.toMVSJ(b.getState());
}

const KEY_COLOR: Record<string, string> = {
  navy: "var(--color-primary)",
  brick: "var(--color-brand)",
  soft: "#9FB3CF",
};

/** The trypsin figure for chapter 2.5. */
export default function ProteinViewer({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];
  const rootRef = useRef<HTMLElement>(null);
  const molRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<{ M: MolstarGlobal; v: MolstarViewer } | null>(null);
  const viewRef = useRef<View>("fold");
  const [view, setView] = useState<View>("fold");
  const [status, setStatus] = useState<string>(t.loadingViewer);

  const render = async (v: View) => {
    const cur = viewerRef.current;
    if (!cur) return;
    try {
      await cur.v.loadMvsData(buildState(cur.M, v, isDark()), "mvsj", {});
      setStatus("");
    } catch {
      setStatus(t.failed);
    }
  };

  // Start the viewer once the figure is near the viewport.
  useEffect(() => {
    const root = rootRef.current;
    const el = molRef.current;
    if (!root || !el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        try {
          const M = await loadMolstar();
          if (cancelled) return;
          const v = await M.Viewer.create(el, {
            layoutIsExpanded: false,
            layoutShowControls: false,
            layoutShowRemoteState: false,
            layoutShowSequence: false,
            layoutShowLog: false,
            layoutShowLeftPanel: false,
            collapseLeftPanel: true,
            viewportShowExpand: false,
            viewportShowSelectionMode: false,
            viewportShowAnimation: false,
            viewportShowTrajectoryControls: false,
            viewportShowControls: false,
            viewportShowSettings: false,
          });
          if (cancelled) {
            v.dispose?.();
            return;
          }
          viewerRef.current = { M, v };
          setStatus(t.loadingStructure);
          await render(viewRef.current);
        } catch {
          if (!cancelled) setStatus(t.failed);
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(root);

    // Redraw in the new colours when the theme switches.
    const mo = new MutationObserver(() => void render(viewRef.current));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelled = true;
      io.disconnect();
      mo.disconnect();
      viewerRef.current?.v.dispose?.();
      viewerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (v: View) => {
    viewRef.current = v;
    setView(v);
    void render(v);
  };

  const info = t.views[view];

  return (
    <section ref={rootRef} className="wide molstar-figure my-12" aria-label={t.aria}>
      <h3 className="text-[30px] font-bold leading-tight tracking-tight md:text-[40px]" style={{ color: "var(--color-primary)" }}>
        {t.title[0]}
        <span style={{ color: "var(--color-brand)" }}>{t.title[1]}</span>
      </h3>
      <p className="mt-3 max-w-[680px] text-[17px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
        {t.lede}
      </p>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div
          className="relative h-[56vh] min-h-[340px] overflow-hidden rounded-2xl lg:col-span-7 lg:h-[min(72vh,640px)]"
          style={{ backgroundColor: "var(--color-surface)" }}
        >
          <div ref={molRef} className="absolute inset-0" />
          {status && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-base font-semibold" style={{ color: "var(--color-text-muted)" }}>
              {status}
            </div>
          )}
          <div
            className="pointer-events-none absolute right-4 bottom-3 rounded-full px-2 py-0.5 text-[13px]"
            style={{ color: "var(--color-text-muted)", backgroundColor: "var(--color-surface)" }}
          >
            {t.hint}
          </div>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.group}>
            {(Object.keys(t.tabs) as View[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={v === view}
                onClick={() => choose(v)}
                className="min-h-11 rounded-full px-[18px] text-base font-semibold"
                style={
                  v === view
                    ? { backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }
                    : { backgroundColor: "var(--color-surface)", color: "var(--color-primary)" }
                }
              >
                {t.tabs[v]}
              </button>
            ))}
          </div>
          <div className="rounded-2xl px-6 py-5" style={{ backgroundColor: "var(--color-surface)" }} aria-live="polite">
            <p className="text-2xl font-bold leading-tight" style={{ color: "var(--color-primary)" }}>{info.h}</p>
            <p className="mt-2 text-[17px] leading-relaxed" style={{ color: "var(--color-text-primary)" }}>{info.p}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px]" style={{ color: "var(--color-text-muted)" }}>
              {info.key.map(([c, l]) => (
                <span key={l} className="inline-flex items-center gap-1.5">
                  <i aria-hidden="true" className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: KEY_COLOR[c] }} />
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl px-6 py-5" style={{ backgroundColor: "var(--color-surface-hover)" }}>
            <p className="text-[17px] leading-relaxed" style={{ color: "var(--color-text-primary)" }}>
              <b style={{ color: "var(--color-primary)" }}>{t.dev[0]}</b> {t.dev[1]}
            </p>
          </div>
          <p className="text-[13px]" style={{ color: "var(--color-text-muted)" }}>{t.source}</p>
        </div>
      </div>
    </section>
  );
}
