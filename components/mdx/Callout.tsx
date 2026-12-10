import { Badge, lang } from "./ui";

type CalloutType = "info" | "warning" | "tip";

interface CalloutProps {
  children: React.ReactNode;
  type?: CalloutType;
  title?: string;
  locale?: string;
}

const LABELS = {
  en: { info: "Note", warning: "Watch out", tip: "Tip" },
  pt: { info: "Nota", warning: "Atenção", tip: "Dica" },
};

/** Side note. Warnings use the ochre attention colour; notes and tips are white. */
export default function Callout({ children, type = "info", title, locale }: CalloutProps) {
  const l = lang(locale);
  const warn = type === "warning";
  return (
    <aside
      className="note my-7 rounded-2xl px-6 py-5"
      style={{ backgroundColor: warn ? "var(--color-warning-bg)" : "var(--color-surface)" }}
      aria-label={LABELS[l][type]}
    >
      <Badge tone={warn ? "white" : "soft"}>{LABELS[l][type]}</Badge>
      {title && (
        <p className="mt-3 mb-2 text-lg font-bold leading-snug" style={{ color: warn ? "var(--color-warning)" : "var(--color-primary)" }}>
          {title}
        </p>
      )}
      <div className={title ? "" : "mt-3"}>{children}</div>
    </aside>
  );
}
