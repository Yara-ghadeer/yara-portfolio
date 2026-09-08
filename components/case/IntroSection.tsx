import Reveal from "../Reveal";
import ImageSlot from "./ImageSlot";
import ImageCard from "./ImageCard";
import MarkedText from "./banzeeni/MarkedText";
import type { IntroSection as IntroSectionContent } from "@/content/cases";
import { SECTION_PAD } from "./SectionCard";

/** Caption under a block. */
const CAPTION = "mt-4 text-micro text-subtle";
/** Same muted class, without the top offset — used above a row. */
const CAPTION_PLAIN = "text-micro text-subtle";

/** Matches the hero's ROLE / TIMELINE / PLATFORM labels. */
const LABEL = "text-eyebrow uppercase text-subtle";

/** A narrow label column beside a wide body column; the label stacks on top below lg. */
// 120px holds a three-word label like WHAT TESTING CHANGED to two lines at the
// eyebrow size; the 24px gap to the body column is unchanged.
const ROW = "grid gap-2 lg:grid-cols-[120px_1fr] lg:gap-6";

/**
 * The case's opening block: a labelled column of body copy, then an optional
 * divider, second label, and a wrapping row of scope tags.
 */
export default function IntroSection({
  intro,
}: {
  intro: IntroSectionContent;
}) {
  return (
    <Reveal>
      <section className={`rounded-card bg-white text-ink ${SECTION_PAD}`}>
        <div className={ROW}>
          <p className={LABEL}>{intro.label}</p>
          <div>
            <div className="flex max-w-measure flex-col gap-4 text-bodysm sm:gap-5">
              {intro.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>
                  <MarkedText text={paragraph} phrase={intro.mark} />
                </p>
              ))}
            </div>

            {/* No label beside it — it closes the section rather than continuing
                it. `text-reflection` is the shared closer style, defined in the
                Tailwind config so other case sections can pick it up. */}
            {intro.closing ? (
              <p className="mt-10 max-w-measure text-reflection sm:mt-12">{intro.closing}</p>
            ) : null}
          </div>
        </div>

        {/*
          Blocks span the full card rather than the body column — a three-up row
          and a wide image both need the width. They render in content order:
          gallery, wide image, then quotes.
        */}
        {intro.gallery ? (
          <div className="mt-12 sm:mt-14">
            {/* Eyebrow, matching the quotes label below. */}
            {intro.gallery.caption ? (
              <p className={LABEL}>{intro.gallery.caption}</p>
            ) : null}
            {intro.gallery.body ? (
              <p className="mt-4 max-w-measure text-bodysm">{intro.gallery.body}</p>
            ) : null}
            {/* Three across from sm, stacked below it. Each screen sits in the
                shared image card, so it expands like the solution screens. */}
            <ul
              className={`mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-6 ${
                intro.gallery.items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
              }`}
            >
              {intro.gallery.items.map((item) => (
                <li key={item.image.alt}>
                  {item.image.src ? (
                    <ImageCard
                      image={{ ...item.image, src: item.image.src }}
                      sizes="(max-width: 640px) 100vw, 300px"
                    />
                  ) : (
                    <ImageSlot image={item.image} sizes="300px" />
                  )}
                  {item.caption ? (
                    <p className={CAPTION}>{item.caption}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {intro.wide ? (
          <div className="mt-12 sm:mt-14">
            <ImageSlot
              image={intro.wide.image}
              sizes="(max-width: 1051px) 100vw, 891px"
            />
            {intro.wide.caption ? (
              <p className={CAPTION}>{intro.wide.caption}</p>
            ) : null}
          </div>
        ) : null}

        {intro.quotes?.items.length ? (
          // Attributed quotes use the label / body row like the copy above,
          // so the grid sits in the body column and can never run wider than
          // the paragraphs. Bare quotes keep the full-width card grid.
          <div
            className={`mt-12 sm:mt-14 ${
              typeof intro.quotes.items[0] === "string" ? "" : ROW
            }`}
          >
            {intro.quotes.label ? (
              <p className={LABEL}>{intro.quotes.label}</p>
            ) : null}
            {/* items-start so each card is only as tall as its own quote —
                a two-line quote next to a one-line one shouldn't stretch. */}
            {/* Attributed quotes sit on the body measure in two columns from
                900px (two 294px columns at 768 force every quote to three
                lines), 48px between columns and 40px between rows so each
                name and quote reads as one pair. */}
            <ul
              className={
                typeof intro.quotes.items[0] === "string"
                  ? "mt-5 grid items-start gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5"
                  : "mt-3 grid max-w-measure items-start gap-y-10 min-[900px]:grid-cols-2 min-[900px]:gap-x-12 lg:mt-0"
              }
            >
              {intro.quotes.items.map((item) =>
                typeof item === "string" ? (
                  <li
                    key={item}
                    className="rounded-[24px] px-6 py-5 text-bodysm"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--bz-teal) 15%, transparent)",
                    }}
                  >
                    {item}
                  </li>
                ) : (
                  // Attributed: plain text, no card. A 2px light rule down the
                  // left with the name · role line and the quote indented from
                  // it, as the quoted lines on the Banzeeni "The rule" band.
                  <li key={item.name} className="border-l-2 border-line pl-5">
                    <p className="text-micro text-subtle">
                      {item.name} · {item.role}
                    </p>
                    <p className="mt-2 text-bodysm">&ldquo;{item.quote}&rdquo;</p>
                  </li>
                ),
              )}
            </ul>
            {/* The reflection closer, as on Msool: 1.3x body in the ink. */}
            {intro.quotes.note ? (
              <p className="mt-12 max-w-measure text-reflection">
                {intro.quotes.note}
              </p>
            ) : null}
          </div>
        ) : null}

        {intro.scope?.length ? (
          <div className="mt-10 border-t border-line pt-5 sm:mt-12 sm:pt-6">
            <div className={ROW}>
              {intro.scopeLabel ? (
                <p className={LABEL}>{intro.scopeLabel}</p>
              ) : (
                <span />
              )}
              {/* Compact tags, wrapping onto as many rows as they need. */}
              <ul className="flex flex-wrap gap-2 sm:gap-3">
                {intro.scope.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-canvas px-4 py-2 text-micro"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </section>
    </Reveal>
  );
}
