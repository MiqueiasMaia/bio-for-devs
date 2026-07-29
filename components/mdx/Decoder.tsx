interface DecoderProps {
  bio: string;
  dev: string;
  title?: string;
}

export default function Decoder({ bio, dev, title }: DecoderProps) {
  return (
    <div
      className="my-8 border font-brand text-sm"
      style={{ borderColor: "var(--color-border-bright)" }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 border-b px-4 py-2 text-xs uppercase tracking-widest"
        style={{
          borderColor: "var(--color-border)",
          backgroundColor: "var(--color-surface)",
          color: "var(--color-text-muted)",
        }}
      >
        <span style={{ color: "var(--color-accent-green)" }}>⟷</span>
        <span>DECODER{title ? ` · ${title}` : ""}</span>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Biology side */}
        <div
          className="border-b p-5 md:border-b-0 md:border-r"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div
            className="mb-3 text-[10px] uppercase tracking-widest"
            style={{ color: "var(--color-text-muted)" }}
          >
            Biology
          </div>
          <p
            className="text-[0.8125rem] leading-relaxed"
            style={{
              color: "var(--color-text-secondary)",
              fontFamily: "inherit",
            }}
          >
            {bio}
          </p>
        </div>

        {/* Computation side */}
        <div
          className="p-5"
          style={{ backgroundColor: "rgba(0,255,157,0.02)" }}
        >
          <div
            className="mb-3 text-[10px] uppercase tracking-widest"
            style={{ color: "var(--color-accent-green)" }}
          >
            {"{ }"} For Developers
          </div>
          <p
            className="text-[0.8125rem] leading-relaxed"
            style={{
              color: "var(--color-text-secondary)",
              fontFamily: "inherit",
            }}
          >
            {dev}
          </p>
        </div>
      </div>
    </div>
  );
}
