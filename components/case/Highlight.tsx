/**
 * One line of text behind a purple marker-pen stripe.
 *
 * box-decoration-clone keeps the stripe on every line when the text wraps —
 * without it a wrapped line gets one long bar with the padding only at the ends.
 * The colour is a one-off accent, deliberately not a token.
 */
export const CHIP =
  "box-decoration-clone rounded-[4px] bg-[#5B2FF9] px-3 py-1 text-bodysm font-bold text-white";

/** The chip alone, for callers that supply their own block element. */
export function HighlightChip({ children }: { children: React.ReactNode }) {
  return <span className={CHIP}>{children}</span>;
}

/** The Msool solution-row form: a paragraph holding one chip, kept on one line
 *  from md up. */
export default function Highlight({ text }: { text: string }) {
  return (
    <p className="mt-8 sm:mt-10">
      <span className={`${CHIP} md:whitespace-nowrap`}>{text}</span>
    </p>
  );
}
