/**
 * Highlight chip in the accent colour — the same chip shape Msool uses for its
 * solution highlights, filled with Banzeeni teal and set in Banzeeni purple.
 *
 * box-decoration-clone keeps the padding and radius on every line when the
 * phrase wraps, so the chip reads as one run of pills rather than one box.
 */
export default function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="box-decoration-clone rounded-[4px] bg-[color:var(--bz-teal)] px-3 py-1 text-[color:var(--bz-purple)]">
      {children}
    </span>
  );
}
