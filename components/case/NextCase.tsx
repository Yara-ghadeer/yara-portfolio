import Link from "next/link";
import { listedCases } from "@/content/cases";

/**
 * The last thing on a case page: a card pointing at the next case, in the same
 * white surface the sections above use. The order wraps, so the final case
 * points back at the first and a reader never reaches a dead end.
 */
export default function NextCase({ slug }: { slug: string }) {
  const index = listedCases.findIndex((study) => study.slug === slug);
  if (index === -1) return null;
  const next = listedCases[(index + 1) % listedCases.length];
  if (!next || next.slug === slug) return null;

  return (
    <Link
      href={`/${next.slug}`}
      aria-label={`Next case: ${next.name} — read the case study`}
      className="group block rounded-card bg-white px-6 py-10 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(23,23,23,0.08)] focus-visible:rounded-card motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-12 sm:py-14"
    >
      <p className="text-eyebrow uppercase text-subtle">Next case</p>
      <div className="mt-3 flex items-center justify-between gap-6">
        <div>
          <h3 className="text-subtitle">{next.name}</h3>
          <p className="mt-2 text-bodysm text-muted">
            {next.cardLabel ?? next.tagline}
          </p>
        </div>
        {/* Presentational: the whole card is already the link. */}
        <span
          aria-hidden="true"
          className="shrink-0 text-[24px] leading-none transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        >
          →
        </span>
      </div>
    </Link>
  );
}
