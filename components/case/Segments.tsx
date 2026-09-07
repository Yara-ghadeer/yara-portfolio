import type { SegmentGroup } from "@/content/cases";

/**
 * A row of 2–4 small cards, sized to the count so three sit three across and
 * four break two-by-two. Built for the inside of a dark SectionCard, so the
 * surface is a light wash over the card's gradient rather than its own colour.
 */
export default function Segments({ segments }: { segments: SegmentGroup }) {
  const columns =
    segments.items.length >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : segments.items.length === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2";

  return (
    <div className="mt-10 sm:mt-12">
      {segments.heading ? (
        <p className="text-eyebrow uppercase text-muted">{segments.heading}</p>
      ) : null}

      <div className={`mt-5 grid auto-rows-fr gap-4 sm:mt-6 ${columns}`}>
        {segments.items.map((segment) => (
          <div
            key={segment.label}
            className="h-full rounded-[24px] bg-white/[0.06] px-6 py-6"
          >
            <p className="text-name font-bold">{segment.label}</p>
            <p className="mt-2 text-micro text-muted">{segment.line}</p>
          </div>
        ))}
      </div>

      {segments.note ? (
        <p className="mt-5 max-w-measure text-bodysm text-muted sm:mt-6">{segments.note}</p>
      ) : null}
    </div>
  );
}
