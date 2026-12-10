"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

/* ── Diagram geometry (viewBox 420 × 360) ─────────────────────────────── */
function sine(x0: number, x1: number, y: number, a: number, per: number, ph: number): string {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 4) pts.push(`${x} ${(y + a * Math.sin(((x - x0) / per) * 2 * Math.PI + ph)).toFixed(1)}`);
  return "M" + pts.join(" L");
}
const DNA_MAIN = sine(40, 380, 72, 26, 96, 0);
const DNA_PAIR = sine(40, 380, 72, 26, 96, Math.PI);
const RUNGS = Array.from({ length: 21 }, (_, k) => 52 + k * 16)
  .map((x) => ({ x, s: Math.sin(((x - 40) / 96) * 2 * Math.PI) }))
  .filter((r) => Math.abs(r.s) > 0.3)
  .map((r) => `M${r.x} ${(72 + 26 * r.s).toFixed(0)}V${(72 - 26 * r.s).toFixed(0)}`);
const MRNA = sine(90, 330, 190, 14, 80, 0);
const MRNA_TICKS = Array.from({ length: 17 }, (_, k) => 98 + k * 14).map(
  (x) => `M${x} ${(190 + 14 * Math.sin(((x - 90) / 80) * 2 * Math.PI)).toFixed(0)}v12`,
);
const BEADS = Array.from({ length: 26 }, (_, i) => {
  const t = (i / 25) * Math.PI * 3.2;
  return [210 + 70 * Math.cos(t) * (1 - i / 40) + (i - 13) * 4, 300 + 24 * Math.sin(t * 1.3)] as const;
});
const CHAIN = "M" + BEADS.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join(" L");
const ARROW = (y: number) => `M210 ${y}v28M201 ${y + 19}l9 11 9-11`;

export default function Hero() {
  const t = useTranslations("home");
  const svgRef = useRef<SVGSVGElement>(null);
  const roles = t.raw("authorRoles") as string[];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(MotionPathPlugin);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(svg);
      const draw = (els: Element[]) =>
        els.forEach((el) => {
          const len = (el as SVGGeometryElement).getTotalLength();
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        });
      draw([...q(".h-dna"), ...q(".h-mrna"), ...q(".h-arrow"), ...q(".h-chain")]);
      gsap.set([q(".h-rungs"), q(".h-ticks")], { opacity: 0 });
      gsap.set(q(".h-bead"), { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".h-reader"), { opacity: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
      intro
        .to(q(".h-dna"), { strokeDashoffset: 0, duration: 1.4, stagger: 0.15 })
        .to(q(".h-rungs"), { opacity: 0.4, duration: 0.5 }, "-=0.6")
        .to(q(".h-arrow")[0], { strokeDashoffset: 0, duration: 0.4 })
        .to(q(".h-mrna"), { strokeDashoffset: 0, duration: 0.9 })
        .to(q(".h-ticks"), { opacity: 0.6, duration: 0.4 }, "-=0.4")
        .to(q(".h-arrow")[1], { strokeDashoffset: 0, duration: 0.4 })
        .to(q(".h-chain"), { strokeDashoffset: 0, duration: 0.9, ease: "none" })
        .to(q(".h-bead"), { scale: 1, duration: 0.25, stagger: 0.03, ease: "back.out(2)" }, "<");

      // Slow cycle: a reader runs along the DNA (transcription), then the mRNA
      // (translation), and the amino acids light up one after another.
      const dnaPath = svg.querySelector<SVGPathElement>(".h-dna");
      const mrnaPath = svg.querySelector<SVGPathElement>(".h-mrna");
      if (!dnaPath || !mrnaPath) return;
      const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
      loop
        .set(q(".h-reader"), { opacity: 1 })
        .to(q(".h-reader"), { duration: 2.4, ease: "none", motionPath: { path: dnaPath, align: dnaPath, alignOrigin: [0.5, 0.5] } })
        .to(q(".h-reader"), { duration: 2.2, ease: "none", motionPath: { path: mrnaPath, align: mrnaPath, alignOrigin: [0.5, 0.5] } })
        .to(q(".h-reader"), { opacity: 0, duration: 0.2 })
        .to(q(".h-bead"), { fill: "var(--color-brand)", scale: 1.4, duration: 0.12, stagger: { each: 0.06, yoyo: true, repeat: 1 } }, "<");
      intro.eventCallback("onComplete", () => {
        loop.play();
      });
    }, svg);
    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-24 pb-14 md:px-16 md:pt-28">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-8 lg:pr-12">
          <h1
            className="font-bold"
            style={{ fontSize: "clamp(44px, 6vw, 86px)", lineHeight: 0.98, letterSpacing: "-0.03em", color: "var(--color-primary)", textWrap: "balance" }}
          >
            {t("titleA")}
            <span style={{ color: "var(--color-brand)" }}>{t("titleB")}</span>
          </h1>
          <p className="mt-7 max-w-[620px] text-[22px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
            {t("lede")}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/chapters/the-gap"
              className="inline-flex h-14 items-center gap-3 rounded-full px-7 text-[19px] font-bold transition-colors"
              style={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}
            >
              {t("ctaPrimary")} <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/chapters"
              className="inline-flex h-14 items-center gap-3 rounded-full border px-7 text-[19px] font-bold"
              style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-text-primary)" }}
            >
              {t("ctaSecondary")} <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <div className="min-h-8 flex-grow" />
          <section
            aria-label="About the author"
            className="flex min-h-[138px] items-center gap-5 rounded-2xl px-6 py-5"
            style={{ backgroundColor: "var(--color-surface)" }}
          >
            <div
              aria-hidden="true"
              className="flex h-[72px] w-[72px] flex-none items-center justify-center rounded-full text-xl font-bold"
              style={{ backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" }}
            >
              MM
            </div>
            <div className="min-w-0">
              <Link href="/about" className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>
                {t("authorName")}
              </Link>
              <p className="mt-1 text-base leading-normal" style={{ color: "var(--color-text-secondary)" }}>
                {roles.map((r, i) => (
                  <span key={r}>
                    {i > 0 && <span aria-hidden="true" style={{ color: "var(--color-border-bright)" }}> · </span>}
                    {r}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-[15px]" style={{ color: "var(--color-text-muted)" }}>{t("authorBasedOn")}</p>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <figure className="m-0 flex flex-grow flex-col justify-center rounded-2xl px-5 pt-5 pb-4" style={{ backgroundColor: "var(--color-surface)" }}>
            <svg ref={svgRef} viewBox="0 0 420 360" role="img" aria-label={t("dogmaAria")} className="block h-auto w-full" fill="none">
              <path className="h-dna" d={DNA_MAIN} stroke="var(--color-primary)" strokeWidth={4} strokeLinecap="round" />
              <path className="h-dna" d={DNA_PAIR} stroke="var(--color-brand)" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
              <path className="h-rungs" d={RUNGS.join("")} stroke="var(--color-primary)" strokeWidth={1.5} opacity={0.4} />
              <path className="h-arrow" d={ARROW(124)} stroke="var(--color-text-muted)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              <path className="h-mrna" d={MRNA} stroke="var(--color-primary)" strokeWidth={4} strokeLinecap="round" />
              <path className="h-ticks" d={MRNA_TICKS.join("")} stroke="var(--color-primary)" strokeWidth={1.5} opacity={0.6} />
              <path className="h-arrow" d={ARROW(224)} stroke="var(--color-text-muted)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              <path className="h-chain" d={CHAIN} stroke="var(--color-primary)" strokeWidth={2} strokeLinejoin="round" opacity={0.5} />
              {BEADS.map(([x, y], i) => (
                <circle key={i} className="h-bead" cx={x.toFixed(0)} cy={y.toFixed(0)} r={5} fill="var(--color-primary)" />
              ))}
              <circle className="h-reader" r={7} fill="var(--color-brand)" opacity={0} />
            </svg>
            <figcaption className="mt-2.5 flex items-baseline gap-2.5 text-[15px] font-semibold" style={{ color: "var(--color-primary)" }}>
              <span>DNA</span>
              <span aria-hidden="true" style={{ color: "var(--color-text-muted)" }}>→</span>
              <span>mRNA</span>
              <span aria-hidden="true" style={{ color: "var(--color-text-muted)" }}>→</span>
              <span>{t("protein")}</span>
              <span className="ml-auto font-normal" style={{ color: "var(--color-text-muted)" }}>{t("dogmaCaption")}</span>
            </figcaption>
          </figure>
          <div className="min-h-[138px] rounded-2xl px-5 py-[18px]" style={{ backgroundColor: "var(--color-surface)" }}>
            <div aria-hidden="true" className="break-all text-base leading-relaxed tracking-[0.2em]" style={{ color: "var(--color-border-bright)" }}>
              GCGCATTACG<span className="font-bold" style={{ color: "var(--color-brand)" }}>ATG</span>GCCAAGTTCGAGCTTACGGATCAAGC
            </div>
            <p className="mt-2.5 text-sm leading-snug" style={{ color: "var(--color-text-muted)" }}>{t("atgNote")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
