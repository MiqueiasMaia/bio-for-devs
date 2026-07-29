"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CURRICULUM } from "@/lib/chapters";

export default function ChapterList() {
  const t = useTranslations("chapters");
  const locale = useLocale();
  const [openParts, setOpenParts] = useState<Set<number>>(new Set([0]));

  function togglePart(n: number) {
    setOpenParts((prev) => {
      const next = new Set(prev);
      if (next.has(n)) {
        next.delete(n);
      } else {
        next.add(n);
      }
      return next;
    });
  }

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

        <div className="flex flex-col">
          {CURRICULUM.map((part, idx) => {
            const isOpen = openParts.has(part.number);
            const partTitle = t(`parts.${part.number}` as Parameters<typeof t>[0]);

            return (
              <motion.div
                key={part.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="border-b"
                style={{ borderColor: "var(--color-border)" }}
              >
                {/* Part header — clickable */}
                <button
                  onClick={() => togglePart(part.number)}
                  className="group flex w-full items-center gap-4 py-4 text-left transition-colors hover:opacity-80"
                >
                  {/* Part number */}
                  <span
                    className="font-brand text-xs tabular-nums shrink-0"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {String(part.number).padStart(2, "0")}
                  </span>

                  {/* Arrow */}
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-brand text-xs shrink-0"
                    style={{ color: "var(--color-accent-green)" }}
                  >
                    ▶
                  </motion.span>

                  {/* Title */}
                  <span
                    className="font-brand text-sm font-bold flex-1 text-left"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {partTitle}
                  </span>

                  {/* Chapter count */}
                  <span
                    className="font-brand text-xs shrink-0 hidden sm:block"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {t("chaptersCount", { count: part.chapters.length })}
                  </span>
                </button>

                {/* Chapter list */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-12 flex flex-col gap-0">
                        {part.chapters.map((chapter) => {
                          const title =
                            locale === "pt"
                              ? chapter.titlePt
                              : chapter.titleEn;

                          return (
                            <Link
                              key={chapter.slug}
                              href={`/chapters/${chapter.slug}`}
                              className="group/ch flex items-center gap-4 border-l py-2.5 pl-4 transition-all"
                              style={{ borderColor: "var(--color-border)" }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                                  "var(--color-accent-green)";
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                                  "var(--color-border)";
                              }}
                            >
                              {/* Chapter number */}
                              <span
                                className="font-brand text-xs tabular-nums shrink-0 w-8"
                                style={{ color: "var(--color-text-muted)" }}
                              >
                                {chapter.number}
                              </span>

                              {/* Title */}
                              <span
                                className="text-sm flex-1 transition-colors group-hover/ch:text-text-primary"
                                style={{ color: "var(--color-text-secondary)" }}
                                onMouseEnter={(e) => {
                                  (e.currentTarget as HTMLSpanElement).style.color =
                                    "var(--color-text-primary)";
                                }}
                                onMouseLeave={(e) => {
                                  (e.currentTarget as HTMLSpanElement).style.color =
                                    "var(--color-text-secondary)";
                                }}
                              >
                                {title}
                              </span>

                              {/* Code badge */}
                              {chapter.hasCode && (
                                <span
                                  className="font-brand text-[10px] uppercase tracking-wider border px-1.5 py-0.5 shrink-0 hidden sm:block"
                                  style={{
                                    color: "var(--color-accent-cyan)",
                                    borderColor: "var(--color-accent-cyan-dim)",
                                    backgroundColor:
                                      "var(--color-accent-cyan-dim)",
                                  }}
                                >
                                  code
                                </span>
                              )}

                              {/* Read time */}
                              <span
                                className="font-brand text-xs shrink-0 hidden md:block"
                                style={{ color: "var(--color-text-muted)" }}
                              >
                                {chapter.estimatedMinutes}m
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
