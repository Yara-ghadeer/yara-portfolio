/**
 * The marked phrase inside a paragraph: set in the accent colour with a 2px
 * underline of the same colour, no fill, so it stays inline with the copy
 * around it.
 */
export default function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[color:var(--bz-teal)] underline decoration-[color:var(--bz-teal)] decoration-2 underline-offset-4">
      {children}
    </span>
  );
}
