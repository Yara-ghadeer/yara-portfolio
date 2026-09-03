/**
 * One line of text behind a purple marker-pen stripe.
 *
 * box-decoration-clone keeps the stripe on every line when the text wraps —
 * without it a wrapped line gets one long bar with the padding only at the ends.
 * That only matters below md, where the line is allowed to break; from md up it
 * is held on one line. The colour is a one-off accent, deliberately not a token.
 */
export default function Highlight({ text }: { text: string }) {
  return (
    <p className="mt-8 sm:mt-10">
      <span className="box-decoration-clone rounded-[4px] bg-[#5B2FF9] px-3 py-1 text-bodysm font-bold text-white md:whitespace-nowrap">
        {text}
      </span>
    </p>
  );
}
