/**
 * The Bio for Devs mark: a double helix on the Biofor 32-unit grid — faint
 * axes, a faint strand, a full strand and two brick end points. Strokes use
 * currentColor; the end points always use the brand brick.
 */
export default function Mark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M4.5 4V27.5H28" strokeWidth={1.5} opacity={0.5} />
      <path d="M6 8C11 8 11 24 16 24S21 8 26 8" strokeWidth={2.5} opacity={0.4} />
      <path d="M6 24C11 24 11 8 16 8S21 24 26 24" strokeWidth={2.5} />
      <circle cx={6} cy={24} r={2} fill="var(--color-brand)" stroke="none" />
      <circle cx={26} cy={24} r={2} fill="var(--color-brand)" stroke="none" />
    </svg>
  );
}
