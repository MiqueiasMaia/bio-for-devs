"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A real molecule you can turn, in the Mol* viewer, with a few ways of looking
 * at it. Each molecule (see molecules.ts) declares its structure file, its
 * texts and how each view is drawn; this component handles loading, theme and
 * layout.
 *
 * The Mol* viewer is large (~5 MB), so it is served from this site
 * (public/vendor/molstar, copied by scripts/copy-molstar.mjs) and loaded only
 * when the figure comes near the viewport. Colours follow the light/dark theme.
 */

/** The subset of the MolViewSpec builder that the molecules use. */
export interface MvsNode {
  component(p: { selector: unknown }): MvsNode;
  representation(p: { type: string }): MvsNode;
  color(p: { color: string }): MvsNode;
  label(p: { text: string }): MvsNode;
  focus(p: { radius_extent?: number; direction?: [number, number, number]; up?: [number, number, number] }): MvsNode;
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

/** Scene colours (Mol* needs literal hex, not CSS variables). */
export interface Palette {
  bg: string;
  navy: string;
  soft: string;
  dim: string;
  brick: string;
}
type KeyColor = "navy" | "brick" | "soft";

/** One way of looking at the molecule. */
export interface MoleculeView {
  id: string;
  tab: string;
  h: string;
  p: string;
  key: [KeyColor, string][];
}
/** Texts of a molecule figure, per locale. */
export interface MoleculeText {
  title: [string, string];
  lede: string;
  group: string;
  views: MoleculeView[];
  dev: [string, string];
  source: string;
  aria: string;
}
/** A molecule: its structure file, texts and how to draw each view. */
export interface Molecule {
  /** Path under /structures/. */
  file: string;
  text: Record<"en" | "pt", MoleculeText>;
  draw: (s: MvsNode, view: string, c: Palette) => void;
}

const UI = {
  en: { hint: "Drag to rotate · scroll to zoom", loadingViewer: "Loading the 3D viewer…", loadingStructure: "Loading the structure…", failed: "The 3D viewer could not load." },
  pt: { hint: "Arraste para girar · role para dar zoom", loadingViewer: "Carregando o visualizador 3D…", loadingStructure: "Carregando a estrutura…", failed: "Não foi possível carregar o visualizador 3D." },
};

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

const isDark = () => document.documentElement.classList.contains("dark");

function palette(dark: boolean): Palette {
  return {
    bg: dark ? "#13294B" : "#FFFFFF",
    navy: dark ? "#DCE4F0" : "#13294B",
    soft: "#9FB3CF",
    dim: dark ? "#3A5480" : "#C9D3E1",
    brick: "#D64A1E",
  };
}

const KEY_COLOR: Record<KeyColor, string> = {
  navy: "var(--color-primary)",
  brick: "var(--color-brand)",
  soft: "#9FB3CF",
};

const VIEWER_OPTIONS = {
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
};

/** A Mol* figure for one molecule, with view buttons and explanations. */
export default function MoleculeViewer({ molecule, locale = "en" }: { molecule: Molecule; locale?: string }) {
  const lang = locale === "pt" ? "pt" : "en";
  const t = molecule.text[lang];
  const ui = UI[lang];
  const rootRef = useRef<HTMLElement>(null);
  const molRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<{ M: MolstarGlobal; v: MolstarViewer } | null>(null);
  const firstView = t.views[0]?.id ?? "";
  const viewRef = useRef<string>(firstView);
  const [view, setView] = useState<string>(firstView);
  const [status, setStatus] = useState<string>(ui.loadingViewer);

  const render = async (v: string) => {
    const cur = viewerRef.current;
    if (!cur) return;
    try {
      const MVS = cur.M.PluginExtensions.mvs.MVSData;
      const c = palette(isDark());
      const b = MVS.createBuilder();
      b.canvas({ background_color: c.bg });
      const url = new URL(`/structures/${molecule.file}`, window.location.href).href;
      const s = b.download({ url }).parse({ format: "mmcif" }).modelStructure();
      molecule.draw(s, v, c);
      await cur.v.loadMvsData(MVS.toMVSJ(b.getState()), "mvsj", {});
      setStatus("");
    } catch {
      setStatus(ui.failed);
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
          const v = await M.Viewer.create(el, VIEWER_OPTIONS);
          if (cancelled) {
            v.dispose?.();
            return;
          }
          viewerRef.current = { M, v };
          setStatus(ui.loadingStructure);
          await render(viewRef.current);
        } catch {
          if (!cancelled) setStatus(ui.failed);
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

  const choose = (v: string) => {
    viewRef.current = v;
    setView(v);
    void render(v);
  };

  const info = t.views.find((v) => v.id === view) ?? t.views[0];

  return (
    <section ref={rootRef} className="wide molstar-figure my-12" aria-label={t.aria}>
      <h3 className="text-[30px] leading-tight font-bold tracking-tight md:text-[40px]" style={{ color: "var(--color-primary)" }}>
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
            {ui.hint}
          </div>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.group}>
            {t.views.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={v.id === view}
                onClick={() => choose(v.id)}
                className="min-h-11 rounded-full px-[18px] text-base font-semibold"
                style={
                  v.id === view
                    ? { backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }
                    : { backgroundColor: "var(--color-surface)", color: "var(--color-primary)" }
                }
              >
                {v.tab}
              </button>
            ))}
          </div>
          {info && (
            <div className="rounded-2xl px-6 py-5" style={{ backgroundColor: "var(--color-surface)" }} aria-live="polite">
              <p className="text-2xl leading-tight font-bold" style={{ color: "var(--color-primary)" }}>{info.h}</p>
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
          )}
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
