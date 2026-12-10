"use client";

import { useEffect, useState } from "react";

/** Brick reading-progress bar along the top edge of the page. */
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function update() {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (el.scrollTop / total) * 100 : 0);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className="fixed top-0 left-0 right-0 z-[60] h-1"
      style={{ backgroundColor: "var(--color-border)" }}
    >
      <div className="h-1" style={{ width: `${progress}%`, backgroundColor: "var(--color-brand)" }} />
    </div>
  );
}
