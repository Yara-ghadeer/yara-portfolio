/** Rounded pill in the accent tint. One line of children per array entry. */
export default function Pill({ lines }: { lines: string[] }) {
  return (
    <div
      className="inline-flex flex-col gap-1 rounded-[24px] px-5 py-4 text-bodysm"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bz-teal) 15%, transparent)",
      }}
    >
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}
