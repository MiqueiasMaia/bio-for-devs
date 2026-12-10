"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** One step card: its number label, heading and paragraph. */
export type StoryStep = [string, string, string];
/** One line of the code panel and an optional comment. */
export type StoryCodeLine = [string, string?];

interface Props {
  /** Accessible name of the drawing. */
  aria: string;
  steps: StoryStep[];
  /** One code line per step; the active step's line is highlighted. */
  code: StoryCodeLine[];
  /** Small print under the code (simplifications, sources). */
  note: string;
  /** Timeline time at which each step is complete (used for reduced motion). */
  stops: number[];
  /** SVG viewBox of the stage. */
  viewBox: string;
  /**
   * Builds the paused timeline. `q` selects inside this figure only. Return
   * the timeline; anything drawn per frame goes in its onUpdate.
   */
  build: (q: (selector: string) => Element[]) => gsap.core.Timeline;
  /** The SVG content of the stage. */
  children: React.ReactNode;
}

/**
 * A scroll-driven figure: step cards on one side, a sticky stage with an SVG
 * and a code panel on the other. Scrolling through the cards scrubs a GSAP
 * timeline; with reduced motion the stage jumps to each step's final state.
 */
export default function ScrollStory({ aria, steps, code, note, stops, viewBox, build, children }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const stepsEl = stepsRef.current;
    if (!root || !stepsEl) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = steps.length;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const tl = build(q);
      tl.pause();
      // Each step owns an equal slice of the scroll and plays exactly its own
      // phase of the timeline (from the previous stop to its stop), finishing
      // at 70% of the slice so the card reads complete while it is centred.
      const timeAt = (progress: number) => {
        const seg = Math.min(n - 1e-6, Math.max(0, progress * n));
        const i = Math.floor(seg);
        const f = Math.min(1, (seg - i) / 0.7);
        const from = i === 0 ? 0 : (stops[i - 1] ?? 0);
        const to = stops[i] ?? tl.duration();
        return from + f * (to - from);
      };
      const seek = gsap.quickTo(tl, "time", { duration: 0.5, ease: "power2.out" });
      ScrollTrigger.create({
        trigger: stepsEl,
        start: "top center",
        end: "bottom bottom",
        onUpdate: (self) => {
          const i = Math.min(n - 1, Math.floor(self.progress * n));
          setActive(i);
          if (reduce) tl.time(stops[i] ?? tl.duration());
          else seek(timeAt(self.progress));
        },
      });
      tl.time(reduce ? (stops[0] ?? 0) : 0);
    }, root);

    return () => ctx.revert();
    // build/steps/stops are static per figure
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={rootRef} className="wide my-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
      <div
        className="sticky top-16 z-10 -mx-5 px-5 pt-3 pb-3 md:-mx-10 md:px-10 lg:order-2 lg:col-span-7 lg:mx-0 lg:flex lg:h-[calc(100vh-64px)] lg:flex-col lg:justify-center lg:gap-3 lg:px-0 lg:pt-0 lg:pb-0"
        style={{ backgroundColor: "var(--color-background)" }}
      >
        <div className="rounded-2xl" style={{ backgroundColor: "var(--color-surface)" }}>
          <svg viewBox={viewBox} role="img" aria-label={aria} className="block h-auto max-h-[38vh] w-full lg:max-h-[62vh]">
            {children}
          </svg>
        </div>
        <pre
          className="mt-3 overflow-x-auto rounded-2xl px-5 py-4 text-[13px] leading-relaxed lg:mt-0 lg:text-[15px]"
          style={{ backgroundColor: "var(--color-code)", color: "#B4BBC6", fontFamily: "var(--font-code)" }}
          aria-label="Code"
        >
          {code.map(([line, comment], i) => (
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
        <p className="mt-2 text-[13px] lg:mt-0" style={{ color: "var(--color-text-muted)" }}>
          {note}
        </p>
      </div>

      <div ref={stepsRef} className="pb-[20vh] lg:order-1 lg:col-span-5 lg:pb-[30vh]">
        {steps.map(([num, h, p], i) => (
          <div key={i} className="flex min-h-[70vh] items-end pb-6 lg:min-h-[85vh] lg:items-center lg:pb-0">
            <div
              className="w-full rounded-2xl p-7 transition-opacity"
              style={{ backgroundColor: "var(--color-surface)", opacity: i === active ? 1 : 0.45 }}
            >
              <div className="text-[15px] font-bold" style={{ color: "var(--color-brand-ink)" }}>{num}</div>
              <h3 className="mt-1 text-2xl leading-tight font-bold md:text-[30px]" style={{ color: "var(--color-primary)" }}>{h}</h3>
              <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{p}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
