/** Shared pieces of the chapter blocks (Biofor design). */
export type L = "en" | "pt";
export const lang = (locale?: string): L => (locale === "pt" ? "pt" : "en");

export function Badge({ children, tone = "soft" }: { children: React.ReactNode; tone?: "soft" | "white" | "onDark" }) {
  const style =
    tone === "white"
      ? { backgroundColor: "var(--color-surface)", color: "var(--color-warning)" }
      : tone === "onDark"
        ? { backgroundColor: "rgba(243, 244, 246, 0.14)", color: "#FFFFFF" }
        : { backgroundColor: "var(--color-surface-hover)", color: "var(--color-primary)" };
  return (
    <span className="inline-block rounded-full px-2.5 py-0.5 text-[13px] font-semibold" style={style}>
      {children}
    </span>
  );
}
