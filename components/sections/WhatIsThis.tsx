"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const FADE_UP = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const CARDS = [
  {
    key: "card1",
    icon: <AnalogiesIcon />,
  },
  {
    key: "card2",
    icon: <CodeIcon />,
  },
  {
    key: "card3",
    icon: <DepthIcon />,
  },
] as const;

export default function WhatIsThis() {
  const t = useTranslations("whatIsThis");

  return (
    <section className="px-4 py-24 md:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={STAGGER}
          className="flex flex-col gap-12"
        >
          <motion.div variants={FADE_UP} className="flex flex-col gap-2">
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

          {/* Cards grid */}
          <motion.div
            variants={STAGGER}
            className="grid gap-0 md:grid-cols-3"
          >
            {CARDS.map(({ key, icon }, idx) => (
              <motion.div
                key={key}
                variants={FADE_UP}
                className="group flex flex-col gap-5 border p-8 transition-colors"
                style={{
                  borderColor: "var(--color-border)",
                  marginLeft: idx > 0 ? "-1px" : "0",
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
                <div
                  className="flex h-10 w-10 items-center justify-center border"
                  style={{
                    borderColor: "var(--color-border-bright)",
                    color: "var(--color-accent-green)",
                  }}
                >
                  {icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3
                    className="font-brand text-sm font-bold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {t(`${key}Title` as "card1Title" | "card2Title" | "card3Title")}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {t(`${key}Description` as "card1Description" | "card2Description" | "card3Description")}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AnalogiesIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 6h2M3 12h2M13 6h2M13 12h2M5 6c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z" />
      <path d="M8 9h2" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="5,6 2,9 5,12" />
      <polyline points="13,6 16,9 13,12" />
      <line x1="10" y1="3" x2="8" y2="15" />
    </svg>
  );
}

function DepthIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="12" width="4" height="4" />
      <rect x="7" y="7" width="4" height="9" />
      <rect x="12" y="2" width="4" height="14" />
    </svg>
  );
}
