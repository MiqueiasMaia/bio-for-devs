"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { GlossaryLocale, LocalizedGlossaryEntry } from "@/lib/glossary";
import { normalizeLocale } from "@/lib/glossary";

interface GlossaryLabels {
  title: string;
  chapterTerms: string;
  definition: string;
  analogy: string;
  pitfall: string;
  seen: string;
  open: string;
  close: string;
}

interface GlossaryContextValue {
  entries: LocalizedGlossaryEntry[];
  labels: GlossaryLabels;
  locale: GlossaryLocale;
  activeTermId: string | null;
  seenTermIds: Set<string>;
  markSeen: (id: string) => void;
  setActiveTermId: (id: string | null) => void;
}

const GlossaryContext = createContext<GlossaryContextValue | null>(null);

const LABELS: Record<GlossaryLocale, GlossaryLabels> = {
  en: {
    title: "Glossary",
    chapterTerms: "Terms in this chapter",
    definition: "Definition",
    analogy: "Analogy",
    pitfall: "Watch out",
    seen: "Seen",
    open: "Open glossary",
    close: "Close",
  },
  pt: {
    title: "Glossario",
    chapterTerms: "Termos deste capitulo",
    definition: "Definicao",
    analogy: "Analogia",
    pitfall: "Cuidado",
    seen: "Visto",
    open: "Abrir glossario",
    close: "Fechar",
  },
};

const STORAGE_KEY = "bio-for-devs:glossary-seen";

export function GlossaryProvider({
  children,
  entries,
  locale,
}: {
  children: React.ReactNode;
  entries: LocalizedGlossaryEntry[];
  locale: string;
}) {
  const normalizedLocale = normalizeLocale(locale);
  const [activeTermId, setActiveTermId] = useState<string | null>(
    entries[0]?.id ?? null
  );
  const [seenTermIds, setSeenTermIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) setSeenTermIds(readSeenTerms());
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const markSeen = useCallback(
    (id: string) => {
      if (seenTermIds.has(id)) return;

      const next = new Set(seenTermIds);
      next.add(id);
      setSeenTermIds(next);
      writeSeenTerms(next);
    },
    [seenTermIds]
  );

  const value = useMemo(
    () => ({
      entries,
      labels: LABELS[normalizedLocale],
      locale: normalizedLocale,
      activeTermId,
      seenTermIds,
      markSeen,
      setActiveTermId,
    }),
    [activeTermId, entries, markSeen, normalizedLocale, seenTermIds]
  );

  return (
    <GlossaryContext.Provider value={value}>
      {children}
    </GlossaryContext.Provider>
  );
}

export function useGlossary() {
  const context = useContext(GlossaryContext);
  if (!context) {
    throw new Error("useGlossary must be used inside GlossaryProvider");
  }
  return context;
}

function readSeenTerms(): Set<string> {
  if (typeof window === "undefined") return new Set();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter(Boolean)) : new Set();
  } catch {
    return new Set();
  }
}

function writeSeenTerms(terms: Set<string>) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...terms]));
  } catch {
  }
}
