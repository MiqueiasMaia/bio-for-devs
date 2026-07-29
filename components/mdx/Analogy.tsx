interface AnalogyProps {
  children: React.ReactNode;
  title?: string;
}

export default function Analogy({ children, title }: AnalogyProps) {
  return (
    <div
      className="my-8 border-l-2 px-5 py-4"
      style={{
        borderColor: "var(--color-accent-green)",
        backgroundColor: "var(--color-accent-green-dim)",
      }}
    >
      <div
        className="mb-2 flex items-center gap-2 font-brand text-xs uppercase tracking-widest"
        style={{ color: "var(--color-accent-green)" }}
      >
        <span>{"{ }"}</span>
        <span>{title ?? "Computational Analogy"}</span>
      </div>
      <div style={{ color: "var(--color-text-secondary)" }}>{children}</div>
    </div>
  );
}
