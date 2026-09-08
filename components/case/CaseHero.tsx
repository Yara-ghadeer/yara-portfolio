import Reveal from "../Reveal";
import ExternalLinkIcon from "./ExternalLinkIcon";
import ImageSlot from "./ImageSlot";
import ScreenMarquee from "./banzeeni/ScreenMarquee";
import type { CaseStudy } from "@/content/cases";
import { SECTION_PAD, SECTION_PAD_X } from "./SectionCard";

/** The default hero keeps its original one-off, so the other four are untouched. */
const LABEL = "text-[13px] font-normal uppercase tracking-[0.08em] text-subtle";
/** The statement hero uses the shared token. */
const LABEL_EYEBROW = "text-eyebrow uppercase text-subtle";
const VALUE = "text-[clamp(0.9375rem,1.1806vw,1.0625rem)] tracking-[-0.01em]";
/** The descriptor line under the title: 15px, grey, 8px below the title. */
const DESCRIPTOR = "mt-2 text-[15px] leading-[1.4] text-subtle";
/** The claim line under the name: the same token and treatment as the statement
 *  hero's, so every case sits on one scale at every breakpoint. */
const TAGLINE = "text-bodysm font-medium text-statement";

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
    /** The default hero's white card, matched exactly. */
    const CARD_SURFACE =
      `rounded-card bg-white text-ink ${SECTION_PAD}`;
    /**
     * The same card, clipping its overflow so the row of screens can run edge
     * to edge and be trimmed by the card's own radius.
     */
    const CARD_SURFACE_MARQUEE = `overflow-hidden ${CARD_SURFACE}`;
    const hasMarquee = Boolean(study.heroScreens?.length);
    const linkIcon = <ExternalLinkIcon />;

    return (
      <Reveal>
        {/*
          "card" matches the default hero exactly — same white card, same
          padding, same image treatment. Without it the hero sits straight on
          the page grey, which is what the marquee hero wants.
        */}
        <section
          className={
            !hasMarquee && study.heroSurface === "card" ? CARD_SURFACE : ""
          }
        >
          {/* With a marquee, the card holds the title, tagline, meta and the
              row of screen tiles, which bleeds to the card's edges. Without
              one, the card wraps the hero image as before. */}
          <div className={hasMarquee ? CARD_SURFACE_MARQUEE : undefined}>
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

          {study.descriptor ? (
            <p className={DESCRIPTOR}>{study.descriptor}</p>
          ) : null}

          {/* Body size at weight 500 — a supporting line, not a second headline.
              16px under the descriptor when there is one. */}
          <p
            className={`max-w-measure text-bodysm font-medium text-statement ${
              study.descriptor ? "mt-4" : "mt-4 sm:mt-5"
            }`}
          >
            {study.tagline}
          </p>

          {/* One column below sm, so each label sits over its value at a
              readable width; three across from sm up. */}
          <dl className="mt-8 grid grid-cols-1 gap-y-6 border-t border-line pt-8 sm:mt-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-0">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className={LABEL_EYEBROW}>{item.label}</dt>
                <dd className={`mt-2 ${VALUE}`}>{item.value}</dd>
              </div>
            ))}
          </dl>

          {hasMarquee ? (
            <div className="mt-8 sm:mt-10">
              <ScreenMarquee screens={study.heroScreens!} />
            </div>
          ) : null}
          </div>

          {hasMarquee ? null : (
            /*
              Served as exported. The mockup carries small UI text that a
              re-encode softens, and at 3x it is already larger than the slot
              needs on a dense display — so there is nothing to gain by
              resizing it and detail to lose.
            */
            <ImageSlot
              image={study.hero}
              zoomable
              priority
              unoptimized
              className="mt-10 sm:mt-12"
            />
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
        // Sides from the shared token; top only, the image runs flush below.
        className={`rounded-card bg-white pt-12 sm:pt-16 ${SECTION_PAD_X} ${
          study.hero.framed ? "pb-10 sm:pb-10" : "pb-12 sm:pb-16"
        }`}
      >
        <h1 className="text-display">{study.name}</h1>
        {study.descriptor ? (
          <p className={DESCRIPTOR}>{study.descriptor}</p>
        ) : null}
        <p
          className={`max-w-measure ${
            study.descriptor ? "mt-4" : "mt-4 sm:mt-5"
          } ${TAGLINE}`}
        >
          {study.tagline}
        </p>

        {/* One per row below sm, three across from sm up — the same stacking as
            the statement hero on /msool and /banzeeni. */}
        <dl className="mt-10 grid grid-cols-1 gap-y-6 border-t border-line pt-8 sm:mt-12 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-0">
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
