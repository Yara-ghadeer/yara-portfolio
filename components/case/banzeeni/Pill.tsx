/** Rounded pill in the accent tint, with a hairline of the same accent. One
 *  line of children per array entry. */
export default function Pill({ lines }: { lines: string[] }) {
  return (
    <div
      className="inline-flex flex-col gap-1 rounded-[24px] border px-5 py-4 text-bodysm"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bz-teal) 22%, transparent)",
        borderColor: "color-mix(in srgb, var(--bz-teal) 35%, transparent)",
      }}
    >
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}
