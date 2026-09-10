/**
 * One line of text behind a marker-pen stripe.
 *
 * box-decoration-clone keeps the stripe on every line when the text wraps —
 * without it a wrapped line gets one long bar with the padding only at the ends.
 * The default fill is Msool's purple, a one-off accent, deliberately not a
 * token; other cases pass their own brand fill.
 */
export const CHIP =
  "box-decoration-clone rounded-[4px] px-3 py-1 text-bodysm font-bold text-white";

export const MSOOL_FILL = "bg-[#5B2FF9]";

/** The chip alone, for callers that supply their own block element. */
export function HighlightChip({
  children,
  bgClassName = MSOOL_FILL,
}: {
  children: React.ReactNode;
  bgClassName?: string;
}) {
  return <span className={`${CHIP} ${bgClassName}`}>{children}</span>;
}

/** The Msool solution-row form: a paragraph holding one chip, kept on one line
 *  from md up. `fill` is a case's own brand colour; without one the chip keeps
 *  Msool's purple. */
export default function Highlight({
  text,
  fill,
}: {
  text: string;
  fill?: string;
}) {
  return (
    <p className="mt-8 sm:mt-10">
      <span
        className={`${CHIP} ${fill ? "" : MSOOL_FILL} md:whitespace-nowrap`}
        style={fill ? { backgroundColor: fill } : undefined}
      >
        {text}
      </span>
    </p>
  );
}
