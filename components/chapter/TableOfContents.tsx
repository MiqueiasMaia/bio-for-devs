"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/mdx";

interface Props {
  headings: Heading[];
  label: string;
}

export default function TableOfContents({ headings, label }: Props) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-72px 0px -75% 0px", threshold: 0 }
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label={label}>
      <p
        className="mb-4 font-brand text-xs uppercase tracking-widest"
        style={{ color: "var(--color-text-muted)" }}
      >
        {label}
      </p>
      <ul className="flex flex-col gap-0">
        {headings.map((h) => {
          const isActive = h.id === activeId;
          return (
            <li key={h.id} style={{ paddingLeft: h.level === 2 ? 0 : "0.75rem" }}>
              <a
                href={`#${h.id}`}
                className="block border-l py-1.5 pl-3 font-brand text-xs transition-all"
                style={{
                  borderColor: isActive
                    ? "var(--color-accent-green)"
                    : "var(--color-border)",
                  color: isActive
                    ? "var(--color-accent-green)"
                    : "var(--color-text-muted)",
                }}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
