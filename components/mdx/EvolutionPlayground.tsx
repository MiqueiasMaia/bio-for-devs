"use client";

import { useEffect, useState } from "react";

/**
 * Chapter 6.3: the chapter's genetic algorithm, running live. The same rules as
 * the lab — 20 sequences, the fitter half survives, children are crossovers
 * plus mutation — with play, step, reset and a mutation-rate slider. Bases that
 * already match the target are navy; the chart tracks the best and the mean.
 */

const TARGET = "ATCGATCGTTACG";
const POP = 20;
const BASES = "ATCG";
const MAX_GEN = 200;

/** Small seeded PRNG (mulberry32), so a reset replays the same run. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fitness = (s: string) => [...s].reduce((n, b, i) => n + (b === TARGET[i] ? 1 : 0), 0);

interface World {
  gen: number;
  pop: string[];
  best: number[];
  mean: number[];
  rand: () => number;
}

function initial(seed: number): World {
  const rand = rng(seed);
  const pick = () => BASES[Math.floor(rand() * 4)]!;
  const pop = Array.from({ length: POP }, () => Array.from(TARGET, pick).join("")).sort((a, b) => fitness(b) - fitness(a));
  const f = pop.map(fitness);
  return { gen: 0, pop, best: [f[0]!], mean: [f.reduce((x, y) => x + y, 0) / POP], rand };
}

/** One generation: keep the fitter half, refill with mutated crossovers. */
function step(w: World, rate: number): World {
  const { rand } = w;
  const pick = () => BASES[Math.floor(rand() * 4)]!;
  const survivors = w.pop.slice(0, POP / 2);
  const choose = () => survivors[Math.floor(rand() * survivors.length)]!;
  const children = Array.from({ length: POP / 2 }, () => {
    const a = choose();
    const b = choose();
    const cut = 1 + Math.floor(rand() * (TARGET.length - 1));
    return Array.from(a.slice(0, cut) + b.slice(cut), (base) => (rand() < rate ? pick() : base)).join("");
  });
  const pop = [...survivors, ...children].sort((a, b) => fitness(b) - fitness(a));
  const f = pop.map(fitness);
  return { gen: w.gen + 1, pop, best: [...w.best, f[0]!], mean: [...w.mean, f.reduce((x, y) => x + y, 0) / POP], rand };
}

const TEXT = {
  en: {
    title: "Watch a population evolve",
    lede: "The chapter's genetic algorithm, running in your browser. Twenty random DNA strings; each generation the fitter half survives and the rest are replaced by mutated crossovers of the survivors.",
    target: "Target",
    generation: "Generation",
    best: "best",
    mean: "mean",
    play: "Play",
    pause: "Pause",
    step: "Step",
    reset: "Reset",
    rate: "Mutation rate",
    solved: (g: number) => `Solved in ${g} generations.`,
    stuck: "Too little mutation can stall the search; too much destroys what selection found. Try 1% and 30%.",
    chart: "Fitness per generation",
  },
  pt: {
    title: "Veja uma população evoluir",
    lede: "O algoritmo genético do capítulo, rodando no seu navegador. Vinte sequências aleatórias de DNA; a cada geração, a metade mais apta sobrevive e o resto é substituído por cruzamentos mutados das sobreviventes.",
    target: "Alvo",
    generation: "Geração",
    best: "melhor",
    mean: "média",
    play: "Rodar",
    pause: "Pausar",
    step: "Uma geração",
    reset: "Recomeçar",
    rate: "Taxa de mutação",
    solved: (g: number) => `Resolvido em ${g} gerações.`,
    stuck: "Mutação de menos pode travar a busca; mutação demais destrói o que a seleção encontrou. Teste 1% e 30%.",
    chart: "Aptidão por geração",
  },
};

/** The genetic-algorithm playground for chapter 6.3. */
export default function EvolutionPlayground({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];
  const [rate, setRate] = useState(0.05);
  const [world, setWorld] = useState<World>(() => initial(42));
  const [running, setRunning] = useState(false);

  const solved = world.best[world.best.length - 1] === TARGET.length;
  const done = solved || world.gen >= MAX_GEN;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setWorld((w) => {
        const last = w.best[w.best.length - 1];
        if (last === TARGET.length || w.gen >= MAX_GEN) return w;
        return step(w, rate);
      });
    }, 180);
    return () => window.clearInterval(id);
  }, [running, rate]);

  const playing = running && !done;
  const pill = "min-h-10 rounded-full px-4 text-[15px] font-semibold disabled:opacity-40";

  // chart geometry
  const W = 300;
  const H = 120;
  const n = Math.max(world.best.length, 20);
  const px = (i: number) => (i / (n - 1)) * W;
  const py = (v: number) => H - (v / TARGET.length) * H;
  const line = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"} ${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");

  return (
    <div className="my-10 rounded-2xl px-6 py-7 md:px-8" style={{ backgroundColor: "var(--color-surface)" }}>
      <p className="text-2xl leading-tight font-bold" style={{ color: "var(--color-primary)" }}>{t.title}</p>
      <p className="mt-2 text-[17px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{t.lede}</p>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr]">
        <div style={{ fontFamily: "var(--font-code)" }}>
          <div className="mb-2 flex items-center gap-3 text-[15px]">
            <span className="w-14 text-[13px] font-semibold" style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-sans)" }}>{t.target}</span>
            <span className="font-bold tracking-[0.18em]" style={{ color: "var(--color-brand)" }}>{TARGET}</span>
          </div>
          <ol aria-label={`${t.generation} ${world.gen}`} className="flex flex-col gap-0.5">
            {world.pop.map((s, r) => (
              <li key={r} className={`${r >= 10 ? "hidden md:flex" : "flex"} items-center gap-3 text-[15px] leading-5`}>
                <span className="w-14 text-right text-[12px]" style={{ color: "var(--color-text-muted)" }}>
                  {fitness(s)}/{TARGET.length}
                </span>
                <span className="tracking-[0.18em]" style={{ fontWeight: r === 0 ? 700 : 400 }}>
                  {[...s].map((b, i) => (
                    <span key={i} style={{ color: b === TARGET[i] ? "var(--color-primary)" : "var(--color-text-muted)", opacity: b === TARGET[i] ? 1 : 0.45 }}>
                      {b}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-[13px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{t.generation}</p>
            <p className="text-5xl leading-none font-bold" style={{ color: "var(--color-primary)" }}>{world.gen}</p>
          </div>
          <figure aria-label={t.chart}>
            <svg viewBox={`-4 -6 ${W + 8} ${H + 12}`} className="block h-auto w-full max-w-[420px]">
              <line x1={0} y1={py(TARGET.length)} x2={W} y2={py(TARGET.length)} stroke="var(--color-brand)" strokeOpacity={0.5} strokeDasharray="4 4" />
              <line x1={0} y1={H} x2={W} y2={H} stroke="var(--color-text-muted)" strokeOpacity={0.4} />
              <path d={line(world.mean)} fill="none" stroke="#9FB3CF" strokeWidth={2.5} />
              <path d={line(world.best)} fill="none" stroke="var(--color-primary)" strokeWidth={3} />
            </svg>
            <figcaption className="mt-1 flex gap-4 text-[13px]" style={{ color: "var(--color-text-muted)" }}>
              <span className="inline-flex items-center gap-1.5"><i className="inline-block h-1 w-4 rounded" style={{ backgroundColor: "var(--color-primary)" }} />{t.best}</span>
              <span className="inline-flex items-center gap-1.5"><i className="inline-block h-1 w-4 rounded" style={{ backgroundColor: "#9FB3CF" }} />{t.mean}</span>
            </figcaption>
          </figure>

          <label className="flex flex-col gap-1.5 text-[15px] font-semibold" style={{ color: "var(--color-text-secondary)" }}>
            <span>
              {t.rate}: <b style={{ color: "var(--color-primary)" }}>{Math.round(rate * 100)}%</b>
            </span>
            <input type="range" min={0.01} max={0.3} step={0.01} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full max-w-[420px] accent-[var(--color-brand)]" />
          </label>

          <div className="flex flex-wrap gap-2">
            <button type="button" className={pill} disabled={done} onClick={() => setRunning((r) => !r)} style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}>
              {playing ? t.pause : t.play}
            </button>
            <button type="button" className={pill} disabled={done || playing} onClick={() => setWorld((w) => step(w, rate))} style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}>
              {t.step}
            </button>
            <button
              type="button"
              className={pill}
              onClick={() => {
                setRunning(false);
                setWorld(initial(42 + Math.floor(Math.random() * 1000)));
              }}
              style={{ color: "var(--color-accent-green)" }}
            >
              {t.reset}
            </button>
          </div>
          <p className="text-[15px] leading-relaxed" aria-live="polite" style={{ color: solved ? "var(--color-brand-ink)" : "var(--color-text-muted)", fontWeight: solved ? 700 : 400 }}>
            {solved ? t.solved(world.gen) : t.stuck}
          </p>
        </div>
      </div>
    </div>
  );
}
