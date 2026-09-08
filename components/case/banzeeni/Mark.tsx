/**
 * Highlight chip in the accent colour — the same chip shape Msool uses for its
 * solution highlights, filled with Banzeeni teal and set in Banzeeni purple by
 * default; a band on another palette passes its own fill and ink.
 *
 * box-decoration-clone keeps the padding and radius on every line when the
 * phrase wraps, so the chip reads as one run of pills rather than one box.
 */
export default function Mark({
  children,
  fill = "var(--bz-teal)",
  ink = "var(--bz-purple)",
}: {
  children: React.ReactNode;
  fill?: string;
  ink?: string;
}) {
  return (
    <span
      className="box-decoration-clone rounded-[4px] px-2 py-1"
      style={{ backgroundColor: fill, color: ink }}
    >
      {children}
    </span>
  );
}
