"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const CARDS = [
  {
    key: "dev",
    icon: "💻",
    accentVar: "--color-accent-green",
    dimVar: "--color-accent-green-dim",
  },
  {
    key: "ds",
    icon: "📊",
    accentVar: "--color-accent-cyan",
    dimVar: "--color-accent-cyan-dim",
  },
  {
    key: "ml",
    icon: "🤖",
    accentVar: "--color-accent-green",
    dimVar: "--color-accent-green-dim",
  },
  {
    key: "researcher",
    icon: "🔬",
    accentVar: "--color-accent-cyan",
    dimVar: "--color-accent-cyan-dim",
  },
] as const;

const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Audience() {
  const t = useTranslations("audience");

  return (
    <section className="px-4 py-24 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-2 mb-12"
        >
          <span
            className="font-brand text-xs uppercase tracking-widest"
            style={{ color: "var(--color-accent-green)" }}
          >
            // {t("heading")}
          </span>
          <div
            className="h-px w-16"
            style={{ backgroundColor: "var(--color-border-bright)" }}
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.1 }}
          className="grid gap-0 sm:grid-cols-2"
        >
          {CARDS.map(({ key, icon, accentVar, dimVar }, idx) => (
            <motion.div
              key={key}
              variants={FADE_UP}
              className="group flex flex-col gap-4 border p-8 transition-colors"
              style={{
                borderColor: "var(--color-border)",
                marginTop: idx >= 2 ? "-1px" : "0",
                marginLeft: idx % 2 === 1 ? "-1px" : "0",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "var(--color-surface)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "transparent";
              }}
            >
              {/* Icon */}
              <div
                className="flex h-10 w-10 items-center justify-center text-lg border"
                style={{
                  borderColor: `var(${dimVar})`,
                  backgroundColor: `var(${dimVar})`,
                }}
              >
                {icon}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-1.5">
                <h3
                  className="font-brand text-sm font-bold"
                  style={{ color: `var(${accentVar})` }}
                >
                  {t(`${key}.title` as Parameters<typeof t>[0])}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {t(`${key}.description` as Parameters<typeof t>[0])}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
