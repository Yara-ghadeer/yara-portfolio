import Mark from "./Mark";

/**
 * Renders `text`, wrapping the first occurrence of `phrase` in a Mark.
 * Keeps the copy in cases.ts as a plain string — the highlight is presentation.
 */
export default function MarkedText({
  text,
  phrase,
}: {
  text: string;
  phrase?: string;
}) {
  if (!phrase) return <>{text}</>;
  const at = text.indexOf(phrase);
  if (at === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, at)}
      <Mark>{phrase}</Mark>
      {text.slice(at + phrase.length)}
    </>
  );
}
