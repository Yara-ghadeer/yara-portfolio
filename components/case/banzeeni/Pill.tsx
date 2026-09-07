/** Rounded box in the accent tint: a faint teal fill, a hairline of the same
 *  accent, and the lines themselves set in teal. One line per array entry. */
export default function Pill({ lines }: { lines: string[] }) {
  return (
    <div
      className="inline-flex flex-col gap-1 rounded-[24px] border px-5 py-4 text-bodysm text-[color:var(--bz-teal)]"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bz-teal) 12%, transparent)",
        borderColor: "color-mix(in srgb, var(--bz-teal) 40%, transparent)",
      }}
    >
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}
