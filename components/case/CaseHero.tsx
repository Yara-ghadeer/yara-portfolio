import Reveal from "../Reveal";
import ImageSlot from "./ImageSlot";
import ScreenMarquee from "./banzeeni/ScreenMarquee";
import type { CaseStudy } from "@/content/cases";

/** The default hero keeps its original one-off, so the other four are untouched. */
const LABEL = "text-[13px] font-normal uppercase tracking-[0.08em] text-subtle";
/** The statement hero uses the shared token. */
const LABEL_EYEBROW = "text-eyebrow uppercase text-subtle";
const VALUE = "text-[clamp(0.9375rem,1.1806vw,1.0625rem)] tracking-[-0.01em]";
const TAGLINE =
  "text-[clamp(1rem,1.3889vw,1.25rem)] leading-[1.5] tracking-[-0.01em] text-subtle";

function metaOf(study: CaseStudy) {
  return [
    { label: "Role", value: study.meta.role },
    { label: "Timeline", value: study.meta.timeline },
    { label: "Platform", value: study.meta.platform },
  ];
}

/** Project name, one-liner, ROLE / TIMELINE / PLATFORM, then the main mockup. */
export default function CaseHero({ study }: { study: CaseStudy }) {
  const meta = metaOf(study);

  /**
   * Centred variant: the card holds only name, tagline and image. The image is
   * full-bleed — the horizontal padding sits on the text instead of the section
   * — and runs to the card's bottom edge with no padding under it, so the card's
   * own radius clips it. The meta row becomes a separate row below the card.
   */
  if (study.heroLayout === "statement") {
    /**
     * Circular white button, top right, on the title's line. Rendered only when
     * `heroLink` is set — a case with no live URL shows no button rather than a
     * dead control.
     */
    const linkClasses =
      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.08)]";
    const linkIcon = (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 4h6v6" />
        <path d="M20 4l-8.5 8.5" />
        <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
      </svg>
    );

    return (
      <Reveal>
        {/*
          `heroCard` puts the hero on the same white card as every other
          section. Without it the hero sits straight on the page's canvas grey,
          and the section clips the image's bleed itself — but only when there
          is an image to clip: the marquee is full-bleed by design and
          overflow-hidden would cut it off at the shell edge.
        */}
        <section
          className={
            study.heroCard
              ? "overflow-hidden rounded-card bg-white px-6 py-12 text-ink sm:px-12 sm:py-16"
              : study.heroScreens?.length
                ? ""
                : "overflow-hidden"
          }
        >
          <div className="flex items-center justify-between gap-6">
            {/* -0.02em: the display token's -0.03em reads tight at 60px here. */}
            <h1 className="text-display tracking-[-0.02em]">{study.name}</h1>

            {study.heroLink ? (
              // `heroLinkHidden` keeps the anchor and its href in the markup and
              // takes it out of the layout, the tab order and the a11y tree.
              // `!hidden` rather than the bare attribute: linkClasses sets
              // `display: flex`, which would otherwise win over `[hidden]`.
              <a
                href={study.heroLink}
                hidden={study.heroLinkHidden}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={study.heroLinkLabel ?? `Visit ${study.name}`}
                className={`${linkClasses} transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink ${
                  study.heroLinkHidden ? "!hidden" : ""
                }`}
              >
                {linkIcon}
              </a>
            ) : null}
          </div>

          {/* Body size at weight 500 — a supporting line, not a second headline. */}
          <p className="mt-4 max-w-[800px] text-bodysm font-medium text-[#3D3D3D] sm:mt-5">
            {study.tagline}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-x-6 border-t border-line pt-8 sm:mt-10">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className={LABEL_EYEBROW}>{item.label}</dt>
                <dd className={`mt-2 ${VALUE}`}>{item.value}</dd>
              </div>
            ))}
          </dl>

          {study.heroScreens?.length ? (
            <div className="mt-12 sm:mt-16">
              <ScreenMarquee screens={study.heroScreens} />
            </div>
          ) : (
            /*
              In the card, the image cancels the card's own padding so it spans
              the full width and runs into the bottom edge — the card's
              overflow-hidden and radius do the clipping. Outside the card it
              cancels main's px-5 / sm:px-8 gutter instead.
            */
            <div
              className={
                study.heroCard
                  ? "-mx-6 -mb-12 sm:-mx-12 sm:-mb-16"
                  : // No card: the image keeps the content column's width and
                    // hangs past the section's bottom, which clips it.
                    "-mb-12 sm:-mb-16"
              }
            >
              <ImageSlot
                image={study.hero}
                zoomable
                priority
                sizes="(max-width: 1051px) 100vw, 987px"
                className="mt-12 sm:mt-16"
              />
            </div>
          )}
        </section>
      </Reveal>
    );
  }

  return (
    <Reveal>
      {/*
        A framed hero carries its own shadow inside the PNG — roughly 90px of
        transparent pixels below the artwork against 70px above. That extra
        margin reads as card padding, so the bottom padding is trimmed to keep
        the gap under the image visually level with the one above it. Heroes
        without a baked shadow keep the standard py-12 / sm:py-16.
      */}
      <section
        className={`rounded-card bg-white px-6 pt-12 sm:px-12 sm:pt-16 ${
          study.hero.framed ? "pb-10 sm:pb-10" : "pb-12 sm:pb-16"
        }`}
      >
        <h1 className="text-display">{study.name}</h1>
        <p className={`mt-4 max-w-[720px] ${TAGLINE}`}>{study.tagline}</p>

        {/* Wraps to 2 + 1 on narrow screens, three across from sm up. */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-12 sm:grid-cols-3">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className={LABEL}>{item.label}</dt>
              <dd className={`mt-2 ${VALUE}`}>{item.value}</dd>
            </div>
          ))}
        </dl>

        <ImageSlot
          image={study.hero}
          zoomable
          priority
          sizes="(max-width: 1051px) 100vw, 987px"
          className="mt-10 sm:mt-12"
        />
      </section>
    </Reveal>
  );
}
