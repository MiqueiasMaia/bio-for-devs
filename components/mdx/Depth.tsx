"use client";

import { useState } from "react";
import { lang } from "./ui";

interface DepthProps {
  title?: string;
  children: React.ReactNode;
  locale?: string;
}

/** "Go deeper": a collapsible white card in the text column. */
export default function Depth({ title, children, locale }: DepthProps) {
  const [open, setOpen] = useState(false);
  const pt = lang(locale) === "pt";
  return (
    <section className="my-7 rounded-2xl" style={{ backgroundColor: "var(--color-surface)" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-6 py-4 text-left text-[17px] font-semibold"
        style={{ color: "var(--color-primary)" }}
      >
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
          style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .2s" }}
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
        <span>{title ?? (pt ? "Para ir mais fundo" : "Go deeper")}</span>
      </button>
      {open && <div className="px-6 pb-5 [&_p]:text-[17px]">{children}</div>}
    </section>
  );
}
