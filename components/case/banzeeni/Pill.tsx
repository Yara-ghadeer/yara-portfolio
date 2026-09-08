/** The two-question block: a 3px accent rule down the left, the lines set in
 *  the accent and indented from it. One line per array entry. The accent
 *  defaults to the Banzeeni teal; a band on another colour passes its own. */
export default function Pill({
  lines,
  accent = "var(--bz-teal)",
}: {
  lines: string[];
  accent?: string;
}) {
  return (
    <div
      className="flex flex-col gap-1 border-l-[3px] pl-5 text-bodysm"
      style={{ borderColor: accent, color: accent }}
    >
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}
