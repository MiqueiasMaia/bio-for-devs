"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getFirstChapterSlug, getTotalChapterCount, CURRICULUM } from "@/lib/chapters";
import CentralDogmaViz from "@/components/viz/CentralDogmaViz";

const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Hero() {
  const t = useTranslations("hero");
  const firstSlug = getFirstChapterSlug();
  const totalChapters = getTotalChapterCount();
  const totalParts = CURRICULUM.length;
  const totalCodeLabs = CURRICULUM.reduce(
    (acc, part) => acc + part.chapters.filter((c) => c.hasCode).length,
    0
  );

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-14 md:px-6">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-accent-green) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent-green) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-5"
        style={{ backgroundColor: "var(--color-accent-green)" }}
      />

      {/* Content wrapper — 2-col on xl */}
      <div className="relative z-10 flex w-full max-w-6xl items-center gap-12 xl:gap-20">
        {/* Left: text */}
        <motion.div
          variants={STAGGER}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-6 w-full xl:max-w-lg"
        >
          {/* Terminal decoration */}
          <motion.div variants={FADE_UP}>
            <div
              className="flex items-center gap-2 border px-3 py-2 font-mono text-xs"
              style={{
                borderColor: "var(--color-border-bright)",
                backgroundColor: "var(--color-surface)",
              }}
            >
              <span className="select-none" style={{ color: "var(--color-text-muted)" }}>$</span>
              <span style={{ color: "var(--color-accent-green)" }}>python</span>
              <span style={{ color: "var(--color-text-secondary)" }}>bio_for_devs.py</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div variants={FADE_UP} className="flex flex-col gap-3">
            <h1
              className="font-brand text-5xl font-bold leading-none tracking-tight md:text-7xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              {t("title")}
              <span className="ml-1 animate-pulse" style={{ color: "var(--color-accent-green)" }}>
                _
              </span>
            </h1>
            <p className="font-brand text-lg md:text-2xl" style={{ color: "var(--color-accent-green)" }}>
              {t("tagline")}
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={FADE_UP}
            className="max-w-xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {t("description")}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={FADE_UP} className="flex flex-wrap gap-3">
            <Link
              href={`/chapters/${firstSlug}`}
              className="font-brand text-sm font-bold px-6 py-3 border transition-all hover:opacity-80 active:scale-95"
              style={{
                color: "var(--color-background)",
                backgroundColor: "var(--color-accent-green)",
                borderColor: "var(--color-accent-green)",
              }}
            >
              {t("cta")} →
            </Link>
            <Link
              href="/chapters"
              className="font-brand text-sm px-6 py-3 border transition-all hover:opacity-80"
              style={{
                color: "var(--color-text-secondary)",
                borderColor: "var(--color-border-bright)",
              }}
            >
              {t("ctaSecondary")}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div variants={FADE_UP} className="flex flex-wrap items-center gap-6 pt-2">
            {[
              { value: totalParts, label: t("statParts") },
              { value: `${totalChapters}+`, label: t("statChapters") },
              { value: totalCodeLabs, label: t("statCodeLabs") },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-1.5">
                <span
                  className="font-brand text-xl font-bold"
                  style={{ color: "var(--color-accent-green)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="font-brand text-xs uppercase tracking-widest"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: visualization — xl only */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 1.0 }}
          className="pointer-events-none hidden xl:flex flex-1 justify-center"
          style={{
            maskImage: "linear-gradient(to left, black 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, black 55%, transparent 100%)",
          }}
        >
          <div className="w-[260px] opacity-55">
            <CentralDogmaViz />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="font-brand text-xs uppercase tracking-widest"
          style={{ color: "var(--color-text-muted)" }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ color: "var(--color-text-muted)" }}
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
