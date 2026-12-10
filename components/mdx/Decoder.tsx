import { lang } from "./ui";

interface DecoderProps {
  bio: string;
  dev: string;
  title?: string;
  locale?: string;
}

/** "Biology / For developers": a full-width panel with two columns. */
export default function Decoder({ bio, dev, title, locale }: DecoderProps) {
  const pt = lang(locale) === "pt";
  const head = "text-[13px] font-semibold";
  return (
    <section
      className="wide my-10 grid grid-cols-1 gap-6 rounded-2xl px-7 py-7 md:grid-cols-2 md:gap-12"
      style={{ backgroundColor: "var(--color-surface)" }}
      aria-label={title ?? (pt ? "Biologia e tradução para devs" : "Biology and its developer translation")}
    >
      <div>
        <p className={head} style={{ color: "var(--color-text-muted)" }}>{pt ? "Biologia" : "Biology"}</p>
        <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--color-text-primary)" }}>{bio}</p>
      </div>
      <div className="md:pl-12 md:[box-shadow:inset_1px_0_0_var(--color-border)]">
        <p className={head} style={{ color: "var(--color-text-muted)" }}>{pt ? "Para devs" : "For developers"}</p>
        <p className="mt-3 text-[17px] leading-relaxed" style={{ color: "var(--color-text-primary)" }}>
          <span aria-hidden="true" className="mr-1.5" style={{ color: "var(--color-brand)" }}>›</span>
          {dev}
        </p>
      </div>
    </section>
  );
}
