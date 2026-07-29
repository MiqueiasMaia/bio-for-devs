type CalloutType = "info" | "warning" | "tip";

interface CalloutProps {
  children: React.ReactNode;
  type?: CalloutType;
  title?: string;
}

const CONFIG: Record<CalloutType, { icon: string; colorVar: string; dimVar: string; label: string }> = {
  info: { icon: "ℹ", colorVar: "--color-info", dimVar: "rgba(59,130,246,0.1)", label: "Note" },
  warning: { icon: "⚠", colorVar: "--color-warning", dimVar: "rgba(245,158,11,0.1)", label: "Warning" },
  tip: { icon: "★", colorVar: "--color-accent-green", dimVar: "--color-accent-green-dim", label: "Tip" },
};

export default function Callout({ children, type = "info", title }: CalloutProps) {
  const cfg = CONFIG[type];
  const dimBg = cfg.dimVar.startsWith("--")
    ? `var(${cfg.dimVar})`
    : cfg.dimVar;

  return (
    <div
      className="my-6 border-l-2 px-5 py-4"
      style={{
        borderColor: `var(${cfg.colorVar})`,
        backgroundColor: dimBg,
      }}
    >
      <div
        className="mb-2 flex items-center gap-2 font-brand text-xs uppercase tracking-widest"
        style={{ color: `var(${cfg.colorVar})` }}
      >
        <span>{cfg.icon}</span>
        <span>{title ?? cfg.label}</span>
      </div>
      <div style={{ color: "var(--color-text-secondary)" }}>{children}</div>
    </div>
  );
}
