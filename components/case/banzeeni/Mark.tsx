/**
 * Hand-drawn underline in the accent colour.
 *
 * An SVG path rather than a border so the stroke can wobble slightly and sit
 * under the descenders. The svg is absolutely positioned so it never affects
 * line height, and it stretches to whatever the wrapped phrase measures.
 */
export default function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.18em] left-0 h-[0.28em] w-full overflow-visible"
      >
        <path
          d="M0.6 5.4C18 2.9 37 2.2 55 3.1c15 0.8 30 2.2 44.4 1.1"
          fill="none"
          stroke="var(--bz-teal)"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
