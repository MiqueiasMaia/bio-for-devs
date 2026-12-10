"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Chapter 6.1: an interactive point mutation on the start of the real human
 * β-globin coding sequence. Clicking a base cycles it A→C→G→T; the codon, the
 * amino acid and the variant class (silent, missense, nonsense, start lost)
 * update at once. Presets include the sickle-cell change GAG→GTG at Glu6.
 */

const ORIGINAL = "ATGGTGCACCTGACTCCTGAGGAG"; // HBB, codons Met, 1–7
const CYCLE: Record<string, string> = { A: "C", C: "G", G: "T", T: "A" };

const CODE: Record<string, string> = {};
{
  const b = "TCAG";
  const aa = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
  let k = 0;
  for (const x of b) for (const y of b) for (const z of b) CODE[x + y + z] = aa[k++]!;
}
const THREE: Record<string, string> = {
  A: "Ala", R: "Arg", N: "Asn", D: "Asp", C: "Cys", E: "Glu", Q: "Gln", G: "Gly", H: "His", I: "Ile",
  L: "Leu", K: "Lys", M: "Met", F: "Phe", P: "Pro", S: "Ser", T: "Thr", W: "Trp", Y: "Tyr", V: "Val", "*": "Stop",
};
type Kind = "hydrophobic" | "polar" | "positive" | "negative" | "special" | "stop";
const KIND: Record<string, Kind> = {
  A: "hydrophobic", V: "hydrophobic", L: "hydrophobic", I: "hydrophobic", M: "hydrophobic", F: "hydrophobic", W: "hydrophobic",
  S: "polar", T: "polar", N: "polar", Q: "polar", Y: "polar", C: "polar",
  K: "positive", R: "positive", H: "positive", D: "negative", E: "negative", G: "special", P: "special", "*": "stop",
};

const translate = (dna: string) => Array.from({ length: dna.length / 3 }, (_, i) => CODE[dna.slice(i * 3, i * 3 + 3)] ?? "?");

type Verdict = "original" | "silent" | "missense" | "nonsense" | "startLost";

const TEXT = {
  en: {
    title: "Try a point mutation",
    lede: "The first codons of the human β-globin gene (HBB). Click any base to change it and watch the protein.",
    dna: "DNA (coding strand)",
    protein: "Protein",
    presets: "Try:",
    sickle: "Sickle cell",
    silent: "A silent one",
    nonsense: "A stop",
    reset: "Reset",
    base: (i: number, b: string) => `Base ${i + 1}, ${b}. Click to change.`,
    verdict: {
      original: ["No change", "The original sequence. Change a base to see what happens."],
      silent: ["Silent (synonymous)", "The codon changed but still codes for the same amino acid. The protein is identical."],
      missense: ["Missense", "One amino acid is replaced by another."],
      nonsense: ["Nonsense", "A premature stop codon. Translation ends here and the protein is cut short."],
      startLost: ["Start lost", "The ATG start codon is gone. The ribosome won't start here, so this protein isn't made at all."],
    } as Record<Verdict, [string, string]>,
    kinds: { hydrophobic: "hydrophobic", polar: "polar", positive: "positive charge", negative: "negative charge", special: "special", stop: "stop" } as Record<Kind, string>,
    numbering: "Numbering follows the mature protein: the initial Met is removed, so GAG is codon 6 (Glu6).",
  },
  pt: {
    title: "Experimente uma mutação pontual",
    lede: "Os primeiros códons do gene humano da β-globina (HBB). Clique em qualquer base para trocá-la e veja o que acontece com a proteína.",
    dna: "DNA (fita codificante)",
    protein: "Proteína",
    presets: "Teste:",
    sickle: "Falciforme",
    silent: "Uma silenciosa",
    nonsense: "Um stop",
    reset: "Voltar ao original",
    base: (i: number, b: string) => `Base ${i + 1}, ${b}. Clique para trocar.`,
    verdict: {
      original: ["Sem mudança", "A sequência original. Troque uma base para ver o que acontece."],
      silent: ["Silenciosa (sinônima)", "O códon mudou, mas ainda codifica o mesmo aminoácido. A proteína é idêntica."],
      missense: ["Missense", "Um aminoácido é trocado por outro."],
      nonsense: ["Nonsense", "Um códon de parada prematuro. A tradução termina aqui e a proteína sai truncada."],
      startLost: ["Perda do início", "O códon de início ATG sumiu. O ribossomo não começa aqui, então esta proteína nem é feita."],
    } as Record<Verdict, [string, string]>,
    kinds: { hydrophobic: "hidrofóbico", polar: "polar", positive: "carga positiva", negative: "carga negativa", special: "especial", stop: "stop" } as Record<Kind, string>,
    numbering: "A numeração segue a proteína madura: a Met inicial é removida, então GAG é o códon 6 (Glu6).",
  },
};

/** Position label of codon i (mature-protein numbering: Met is 0). */
const posLabel = (i: number) => (i === 0 ? "" : String(i));

/** The point-mutation playground for chapter 6.1. */
export default function MutationPlayground({ locale = "en" }: { locale?: string }) {
  const t = TEXT[locale === "pt" ? "pt" : "en"];
  const [dna, setDna] = useState(ORIGINAL);
  const rootRef = useRef<HTMLDivElement>(null);
  const changedRef = useRef<number[]>([]);

  const orig = translate(ORIGINAL);
  const prot = translate(dna);
  const stopAt = prot.indexOf("*");
  const firstDiff = prot.findIndex((a, i) => a !== orig[i]);

  let verdict: Verdict = "original";
  if (dna !== ORIGINAL) {
    if (firstDiff === -1) verdict = "silent";
    else if (firstDiff === 0) verdict = "startLost";
    else if (prot[firstDiff] === "*") verdict = "nonsense";
    else verdict = "missense";
  }
  const [vTitle, vText] = t.verdict[verdict];
  const swap =
    verdict === "missense" && firstDiff > 0
      ? `${THREE[orig[firstDiff]!]}${firstDiff} (${t.kinds[KIND[orig[firstDiff]!]!]}) → ${THREE[prot[firstDiff]!]} (${t.kinds[KIND[prot[firstDiff]!]!]}).`
      : "";

  // A short pop on whatever just changed.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = changedRef.current.flatMap((i) => [root.querySelector(`[data-base="${i}"]`), root.querySelector(`[data-aa="${Math.floor(i / 3)}"]`)]).filter(Boolean);
    // On narrow screens the changed codon may be scrolled out of the row: bring it in.
    const first = targets[0];
    if (first instanceof HTMLElement) first.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    if (targets.length) gsap.fromTo(targets, { scale: 1.35 }, { scale: 1, duration: 0.35, ease: "back.out(3)" });
    gsap.fromTo(root.querySelector("[data-verdict]"), { y: 6, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.3 });
  }, [dna]);

  const set = (next: string) => {
    changedRef.current = [...next].map((b, i) => (b !== dna[i] ? i : -1)).filter((i) => i >= 0);
    setDna(next);
  };
  const mutate = (i: number) => set(dna.slice(0, i) + (CYCLE[dna[i]!] ?? "A") + dna.slice(i + 1));
  const preset = (i: number, b: string) => set(ORIGINAL.slice(0, i) + b + ORIGINAL.slice(i + 1));

  const pill = "min-h-10 rounded-full px-4 text-[15px] font-semibold";
  const accent = verdict === "original" || verdict === "silent" ? "var(--color-primary)" : "var(--color-brand)";

  return (
    <div ref={rootRef} className="my-10 rounded-2xl px-6 py-7 md:px-8" style={{ backgroundColor: "var(--color-surface)" }}>
      <p className="text-2xl font-bold leading-tight" style={{ color: "var(--color-primary)" }}>{t.title}</p>
      <p className="mt-2 text-[17px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{t.lede}</p>

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="flex min-w-max gap-2" style={{ fontFamily: "var(--font-code)" }}>
          {prot.map((aa, c) => {
            const after = stopAt >= 0 && c > stopAt;
            const aaChanged = aa !== orig[c];
            return (
              <div key={c} className="flex flex-col items-center" style={{ opacity: after ? 0.3 : 1 }}>
                <div className="flex rounded-lg p-1" style={{ backgroundColor: "var(--color-background)" }}>
                  {[0, 1, 2].map((k) => {
                    const i = c * 3 + k;
                    const b = dna[i]!;
                    const changed = b !== ORIGINAL[i];
                    return (
                      <button
                        key={k}
                        type="button"
                        data-base={i}
                        aria-label={t.base(i, b)}
                        onClick={() => mutate(i)}
                        className="h-10 w-[26px] rounded-md text-xl font-bold transition-colors hover:bg-[var(--color-surface-hover)]"
                        style={changed ? { backgroundColor: "var(--color-brand)", color: "#FFFFFF" } : { color: "var(--color-primary)" }}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
                <div
                  data-aa={c}
                  className="mt-2 rounded-full px-2.5 py-0.5 text-[15px] font-bold"
                  style={
                    aaChanged
                      ? { backgroundColor: "var(--color-brand)", color: "#FFFFFF" }
                      : { backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }
                  }
                >
                  {THREE[aa] ?? aa}
                </div>
                <div className="mt-1 h-4 text-xs" style={{ color: "var(--color-text-muted)" }}>{posLabel(c)}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-1 flex justify-between text-[13px]" style={{ color: "var(--color-text-muted)" }}>
        <span>5′ {t.dna} → {t.protein}</span>
      </div>

      <div data-verdict className="mt-5 rounded-xl px-5 py-4" style={{ backgroundColor: "var(--color-background)" }} aria-live="polite">
        <p className="text-lg font-bold" style={{ color: accent }}>{vTitle}</p>
        <p className="mt-1 text-base leading-relaxed" style={{ color: "var(--color-text-primary)" }}>
          {vText} {swap}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{t.presets}</span>
        <button type="button" className={pill} style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }} onClick={() => preset(19, "T")}>
          {t.sickle} · GAG→GTG
        </button>
        <button type="button" className={pill} style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }} onClick={() => preset(20, "A")}>
          {t.silent} · GAG→GAA
        </button>
        <button type="button" className={pill} style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }} onClick={() => preset(18, "T")}>
          {t.nonsense} · GAG→TAG
        </button>
        <button type="button" className={pill} style={{ color: "var(--color-accent-green)" }} onClick={() => set(ORIGINAL)}>
          {t.reset}
        </button>
      </div>
      <p className="mt-4 text-[13px]" style={{ color: "var(--color-text-muted)" }}>{t.numbering}</p>
    </div>
  );
}
