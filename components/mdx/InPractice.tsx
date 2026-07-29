interface InPracticeProps {
  children: React.ReactNode;
  tool?: string;
}

export default function InPractice({ children, tool }: InPracticeProps) {
  return (
    <div
      className="my-8 border-l-2 px-5 py-4"
      style={{
        borderColor: "var(--color-accent-cyan)",
        backgroundColor: "var(--color-accent-cyan-dim)",
      }}
    >
      <div
        className="mb-2 flex items-center gap-2 font-brand text-xs uppercase tracking-widest"
        style={{ color: "var(--color-accent-cyan)" }}
      >
        <span>{"</>"}</span>
        <span>In Practice</span>
        {tool && (
          <span style={{ color: "var(--color-text-muted)" }}>— {tool}</span>
        )}
      </div>
      <div style={{ color: "var(--color-text-secondary)" }}>{children}</div>
    </div>
  );
}
