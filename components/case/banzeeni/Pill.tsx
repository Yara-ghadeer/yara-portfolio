/** The two-question block: a 3px accent rule down the left, the lines set in
 *  the accent and indented from it. One line per array entry. */
export default function Pill({ lines }: { lines: string[] }) {
  return (
    <div className="flex flex-col gap-1 border-l-[3px] border-[color:var(--bz-teal)] pl-5 text-bodysm text-[color:var(--bz-teal)]">
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}
