import { Badge, lang } from "./ui";

interface InPracticeProps {
  children: React.ReactNode;
  tool?: string;
  locale?: string;
}

/** "In practice" block: a white card in the text column, naming the tool. */
export default function InPractice({ children, tool, locale }: InPracticeProps) {
  const pt = lang(locale) === "pt";
  return (
    <section className="my-8 rounded-2xl px-6 py-5" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge>{pt ? "Na prática" : "In practice"}</Badge>
        {tool && <span className="text-[15px] font-semibold" style={{ color: "var(--color-text-muted)" }}>{tool}</span>}
      </div>
      {children}
    </section>
  );
}
