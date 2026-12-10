import { Badge, lang } from "./ui";

interface AnalogyProps {
  children: React.ReactNode;
  title?: string;
  locale?: string;
}

/** Computational analogy, shown as a white side note. */
export default function Analogy({ children, title, locale }: AnalogyProps) {
  const pt = lang(locale) === "pt";
  return (
    <aside className="note my-7 rounded-2xl px-6 py-5" style={{ backgroundColor: "var(--color-surface)" }} aria-label={pt ? "Analogia computacional" : "Computational analogy"}>
      <Badge>{pt ? "Analogia" : "Analogy"}</Badge>
      {title && (
        <p className="mt-3 mb-2 text-lg font-bold leading-snug" style={{ color: "var(--color-primary)" }}>
          {title}
        </p>
      )}
      <div className={title ? "" : "mt-3"}>{children}</div>
    </aside>
  );
}
