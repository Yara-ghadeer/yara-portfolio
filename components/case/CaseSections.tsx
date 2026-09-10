import Image from "next/image";
import Reveal from "../Reveal";
import { SECTION_PAD, SECTION_PAD_X } from "./SectionCard";
import ImageSlot from "./ImageSlot";
import ImageCard, { ExpandHint } from "./ImageCard";
import ZoomableImage from "./ZoomableImage";
import ExternalLinkIcon from "./ExternalLinkIcon";
import StaggerReveal from "./StaggerReveal";
import type { CaseSection, CaptionedImage } from "@/content/cases";
import MarkedText from "./banzeeni/MarkedText";
import Pill from "./banzeeni/Pill";
import ScrollyFlow from "./banzeeni/ScrollyFlow";
import ScreenTile from "./ScreenTile";
import ServiceMarquee from "./banzeeni/ServiceMarquee";

/** Banzeeni purple — the two dark bands and the persona initial. */
const PURPLE = "var(--bz-purple)";

/**
 * Every text class below is lifted from the Msool sections so the two cases
 * share one type scale. The Banzeeni-specific colours are --bz-teal and --bz-purple, and it
 * is used in exactly two places: step numbers and persona role tags.
 */
const ACCENT = "text-[color:var(--bz-teal)]";

/** SectionCard's surface and padding, matched exactly. */
const CARD = `rounded-card bg-white text-ink ${SECTION_PAD}`;
const DARK = `rounded-card text-white ${SECTION_PAD}`;

/** Msool: `mt-3 text-name font-bold` on approach step titles. */
const H4 = "text-name font-bold";
/** Msool: `mb-10 max-w-measure text-bodysm` on section lead lines. */
const LEAD = "mt-6 max-w-measure text-bodysm sm:mt-8";
/** Msool: `mt-4 text-bodysm` on block bodies. */
const BODY = "text-bodysm";
/** The small uppercase label the intro uses for WHERE IT STARTED. */
const EYEBROW = "text-eyebrow uppercase text-subtle";
/** Msool: `text-micro text-subtle` light / `text-micro text-muted` dark. */
const META = "text-micro text-subtle";
const META_DARK = "text-micro text-muted";
/** Msool: `rounded-[24px] … px-6 py-6` on its Segments cards, on the page grey. */
const CARD_LIGHT = "rounded-[24px] bg-canvas px-6 py-6";
/** Msool's statement line — the tagline treatment used for pull quotes. */
/** Persona quotes: the 24px `name` step, regular weight, statement grey. */
const QUOTE = "text-name text-statement";
/** IntroSection's caption treatment. */
const CAPTION = "mt-4 text-micro text-subtle";
/** Msool: content sits `mt-6 sm:mt-8` under its label; blocks `mt-10 sm:mt-12`. */
const BLOCK = "mt-10 sm:mt-12";

/** A foundations board: a white card with a hairline, the artwork inside,
 *  and one micro line under the card. Fills its grid cell so paired boards
 *  share a height, with the artwork centred in whatever is left. */
const BOARD_CARD = "rounded-[20px] border border-line bg-white p-4 sm:p-6";

/** A board that opens full size: the whole card is the trigger, with the
 *  same hover-revealed hint as the other image cards. Sized by its content. */
function ZoomBoard({ item, sizes }: { item: CaptionedImage; sizes: string }) {
  if (!item.image.src) return null;
  // Fills its grid cell, card at the top and caption pinned to the foot, so
  // paired boards of different heights still start their captions on one
  // line without stretching the shorter card.
  return (
    <figure className="flex h-full flex-col">
      <ZoomableImage
        image={{ ...item.image, src: item.image.src }}
        sizes={sizes}
        unoptimized={item.image.src.endsWith(".svg")}
        overlayClassName="bg-ink/80"
        className={`flex w-full flex-col text-left ${BOARD_CARD}`}
        imageWrapperClassName="block [&_img]:h-auto [&_img]:w-full"
        after={<ExpandHint />}
      />
      {item.caption ? (
        <figcaption className={`mt-auto pt-4 ${META}`}>
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function Board({ item, sizes }: { item: CaptionedImage; sizes: string }) {
  return (
    <figure className="flex h-full flex-col">
      <div className={`flex flex-1 items-center ${BOARD_CARD}`}>
        <Image
          src={item.image.src ?? ""}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          sizes={sizes}
          unoptimized={item.image.src?.endsWith(".svg")}
          className="h-auto w-full"
        />
      </div>
      {item.caption ? (
        <figcaption className={CAPTION}>{item.caption}</figcaption>
      ) : null}
    </figure>
  );
}

function EvidenceCard({
  evidence,
}: {
  evidence: { label: string; quote: string; source?: string; href?: string };
}) {
  const body = (
    <>
      <p className={META_DARK}>{evidence.label}</p>
      <p className={`mt-2 ${BODY}`}>{evidence.quote}</p>
      {evidence.source ? (
        <p className={`mt-2 ${META_DARK}`}>{evidence.source}</p>
      ) : null}
    </>
  );
  // Bleeds into the section's side padding by its own horizontal padding, so
  // the text inside starts on the section's text edge. Shallow vertically so
  // the card is no taller than the copy around it, and on the 12px screen
  // radius so it reads as an inset panel, not a card floating in a card.
  const surface =
    "relative mt-6 -mx-6 block rounded-screen bg-white/[0.08] px-6 py-3 sm:-mx-8 sm:px-8";
  return evidence.href ? (
    // The whole card is the link; the circle is the visible affordance, a
    // 44px tap target inset from the corner, darkening when the card is
    // hovered or focused.
    <a
      href={evidence.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${evidence.label} — open the listing, opens in a new tab`}
      // Right padding keeps every line clear of the circle, at any width.
      className={`group ${surface} sm:pr-24 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white`}
    >
      {body}
      <span
        aria-hidden="true"
        // Below sm the circle sits on its own row under the source line,
        // right-aligned, so it never shares a line with the quote. From sm it
        // floats at the card's right edge, vertically centred.
        className="ml-auto mt-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[color:var(--bz-purple)] transition-colors group-hover:bg-[#E9E4EA] group-focus-visible:bg-[#E9E4EA] sm:absolute sm:bottom-0 sm:right-6 sm:top-0 sm:my-auto"
      >
        <ExternalLinkIcon />
      </span>
    </a>
  ) : (
    <div className={surface}>{body}</div>
  );
}

/** A stat figure. A trailing ★ is set at 60% of the digits, on the same
 *  baseline, so a rating reads at the same visual width as the counts. */
function StatValue({ value }: { value: string }) {
  if (!value.endsWith("★")) return <>{value}</>;
  return (
    <>
      {value.slice(0, -1)}
      <span className="text-[0.6em]">★</span>
    </>
  );
}

function Head({ heading, body }: { heading: string; body?: string }) {
  return (
    <>
      <p className={EYEBROW}>{heading}</p>
      {body ? <p className={`mt-4 max-w-measure ${BODY}`}>{body}</p> : null}
    </>
  );
}

export default function CaseSections({
  sections,
}: {
  sections: CaseSection[];
}) {
  return (
    <>
      {sections.map((section, index) => {
        const key = `${section.kind}-${index}`;

        switch (section.kind) {
          case "personas":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  {/* An eyebrow, not a heading — the section reads as a run of
                      labelled blocks, like the intro above it. */}
                  <p className={EYEBROW}>{section.heading}</p>
                  {section.intro ? (
                    <p className={LEAD}>{section.intro}</p>
                  ) : null}

                  {/* Customers: the quote leads, one micro line names the
                      person. The cards stretch to the row and the line is
                      pushed to the foot, so the three attributions align. */}
                  <StaggerReveal
                    className={`grid gap-5 sm:gap-6 lg:grid-cols-3 ${BLOCK}`}
                  >
                    {section.cards.map((card) => (
                      <div
                        key={card.name}
                        className={`${CARD_LIGHT} flex flex-col`}
                      >
                        <p className={QUOTE}>{card.quote}</p>
                        <p className={`mt-auto pt-6 ${META}`}>
                          {card.name} · {card.role}
                        </p>
                      </div>
                    ))}
                  </StaggerReveal>

                  {/* Same padding as the customer cards above. */}
                  {section.spotlight ? (
                    <div className={`mt-12 sm:mt-16 ${CARD_LIGHT}`}>
                      <div>
                        <p className={EYEBROW}>{section.spotlight.eyebrow}</p>
                        <p className={`mt-4 ${QUOTE}`}>
                          {section.spotlight.quote}
                        </p>
                        <p className={`mt-6 ${META}`}>
                          {section.spotlight.name}
                        </p>
                        <p className={`mt-4 max-w-measure ${BODY}`}>
                          {section.spotlight.body}
                        </p>
                        {section.spotlight.footnote ? (
                          <p className={`mt-6 ${META}`}>
                            {section.spotlight.footnote}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  {section.closing ? (
                    <div className={BLOCK}>
                      {section.closingLabel ? (
                        <p className={EYEBROW}>{section.closingLabel}</p>
                      ) : null}
                      <p className={`mt-4 max-w-measure ${BODY}`}>
                        {section.closing}
                      </p>
                      {section.closingReflection ? (
                        <p className={`mt-6 max-w-measure ${BODY}`}>
                          {section.closingReflection}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {section.brief ? (
                    <div className="mt-16">
                      <p className={EYEBROW}>{section.brief.heading}</p>
                      {/* No bullet-list style exists elsewhere, so this is a
                          plain list: a teal dot, then the line. */}
                      <ul className="mt-6 flex max-w-measure flex-col gap-3">
                        {section.brief.items.map((item) => (
                          <li key={item} className={`flex gap-3 ${BODY}`}>
                            <span
                              aria-hidden="true"
                              className="mt-[0.53em] h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: "var(--bz-teal)" }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </section>
              </Reveal>
            );

          case "thesis":
            return (
              <Reveal key={key}>
                <section
                  // Deeper than the shared vertical padding: the band holds
                  // little copy, so it would otherwise sit far shorter than
                  // its neighbours.
                  className={`rounded-card py-16 text-white sm:py-24 ${SECTION_PAD_X}`}
                  style={{ backgroundColor: section.background ?? PURPLE }}
                >
                  {/* Msool's dark section labels its statement with an eyebrow
                      (SectionCard, labelStyle "eyebrow"), not a heading. */}
                  <p
                    className={`text-eyebrow uppercase ${
                      section.eyebrowWhite ? "text-white" : "text-muted"
                    }`}
                  >
                    {section.heading}
                  </p>
                  {/* The statement is the section's heading. 700px, not the
                      usual 860, so it breaks after the first sentence. */}
                  <h2 className="mt-6 max-w-[700px] text-title sm:mt-8">
                    <MarkedText
                      text={section.statement}
                      phrase={section.statementMark}
                      fill={section.markFill}
                      ink={section.markInk}
                    />
                  </h2>
                  <p className={`mt-8 max-w-measure ${BODY} sm:mt-10`}>
                    {section.body}
                  </p>
                  {section.pill ? (
                    <div className="mt-6">
                      <Pill lines={section.pill} accent={section.accent} />
                    </div>
                  ) : null}
                  {section.bodyAfter ? (
                    <p className={`mt-6 max-w-measure ${BODY}`}>
                      <MarkedText
                        text={section.bodyAfter}
                        phrase={section.mark}
                        fill={section.markFill}
                        ink={section.markInk}
                      />
                    </p>
                  ) : null}
                </section>
              </Reveal>
            );

          case "beforeAfter": {
            const body = Array.isArray(section.body)
              ? section.body
              : section.body
                ? [section.body]
                : [];
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  {/* Same shape as the intro: an eyebrow, the copy at full
                      width, then the screens in the shared card below. */}
                  <p className={EYEBROW}>{section.heading}</p>
                  {body.length ? (
                    <div
                      className={`mt-4 flex max-w-measure flex-col gap-4 ${BODY}`}
                    >
                      {body.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                  {/* Both screens on the shared screen tile at the same width,
                      so they render at the same scale; the pair is capped and
                      centred rather than stretched across the card. */}
                  {/* Side by side from sm, where each screen still reads at
                      roughly 260px. Below that two columns put them at ~117px,
                      too small to make out, so they stack full width instead. */}
                  <ul
                    className={`mx-auto grid max-w-[320px] grid-cols-1 gap-8 sm:max-w-[600px] sm:grid-cols-2 sm:gap-6 ${BLOCK}`}
                  >
                    {section.items.map((item) => (
                      <li key={item.image.alt}>
                        <ScreenTile
                          image={item.image}
                          sizes="(max-width: 640px) 90vw, 290px"
                        />
                        {item.caption ? (
                          <p className="mt-3 text-center text-micro text-ink">
                            {item.caption}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            );
          }

          case "scrolly":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <ScrollyFlow
                    heading={section.heading}
                    steps={section.steps}
                  />
                </section>
              </Reveal>
            );

          case "carousel":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <Head heading={section.heading} body={section.body} />
                  {section.eyebrow ? (
                    <p className={`${EYEBROW} ${BLOCK}`}>{section.eyebrow}</p>
                  ) : null}
                  <div className={section.eyebrow ? "mt-6 sm:mt-8" : BLOCK}>
                    <ServiceMarquee items={section.items} />
                  </div>
                </section>
              </Reveal>
            );

          case "roles":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <p className={EYEBROW}>{section.heading}</p>
                  {section.body ? (
                    <p className={`mt-4 max-w-measure ${BODY}`}>
                      <MarkedText text={section.body} phrase={section.mark} />
                    </p>
                  ) : null}
                  {section.fanHeading ? (
                    <p className={`${EYEBROW} ${BLOCK}`}>
                      {section.fanHeading}
                    </p>
                  ) : null}
                  {section.fanBody ? (
                    <p className={`mt-4 max-w-measure ${BODY}`}>
                      {section.fanBody}
                    </p>
                  ) : null}
                  {/* One column per role, the same tile as the services grid.
                      Stacks full width below lg. */}
                  <ul
                    className={`grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6 ${
                      section.fanHeading || section.fanBody
                        ? "mt-6 sm:mt-8"
                        : BLOCK
                    }`}
                  >
                    {section.rows.map((row) => (
                      <li key={row.name}>
                        {row.images[0] ? (
                          <ScreenTile
                            image={row.images[0]}
                            sizes="(max-width: 1024px) 100vw, 320px"
                          />
                        ) : null}
                        <h3 className={`mt-4 ${H4}`}>{row.name}</h3>
                        <p className={`mt-1 ${META}`}>{row.body}</p>
                      </li>
                    ))}
                  </ul>

                  {section.note ? (
                    // A ruled-off sub-point under the role grid: text and a
                    // narrower tile, both starting at the top of the row.
                    <div className="mt-14 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:mt-20 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-12">
                      <div>
                        <p className={EYEBROW}>{section.note.title}</p>
                        <p className={`mt-4 ${BODY}`}>{section.note.body}</p>
                      </div>
                      <ScreenTile
                        image={section.note.image}
                        sizes="(max-width: 1024px) 100vw, 320px"
                      />
                    </div>
                  ) : null}
                </section>
              </Reveal>
            );

          case "blueprint":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <Head heading={section.heading} body={section.body} />
                  {section.lead ? (
                    <p className={`mt-4 max-w-measure ${BODY}`}>
                      {section.lead}
                    </p>
                  ) : null}
                  <div className={BLOCK}>
                    {section.wide.image.src ? (
                      <ImageCard
                        image={{
                          ...section.wide.image,
                          src: section.wide.image.src,
                        }}
                        sizes="(max-width: 1051px) 90vw, 800px"
                        variant="wide"
                      />
                    ) : (
                      <ImageSlot image={section.wide.image} />
                    )}
                  </div>
                  {section.columnsLabel ? (
                    <p className={`${EYEBROW} ${BLOCK}`}>
                      {section.columnsLabel}
                    </p>
                  ) : null}
                  <div
                    // From sm each column is a subgrid spanning two rows, so
                    // the three bodies start on one line even if a heading
                    // wraps, while heading and body stay paired in the markup.
                    className={`grid gap-8 sm:grid-cols-3 sm:gap-10 ${
                      section.columnsLabel ? "mt-6 sm:mt-8" : BLOCK
                    }`}
                  >
                    {section.columns.map((column) => (
                      <div
                        key={column.title}
                        className="sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:gap-0"
                      >
                        <h3 className={H4}>{column.title}</h3>
                        <p className={`mt-3 ${BODY}`}>{column.body}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            );

          case "testing":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <Head heading={section.heading} body={section.body} />

                  {section.workedHeading ? (
                    <p className={`${EYEBROW} ${BLOCK}`}>
                      {section.workedHeading}
                    </p>
                  ) : null}
                  <ul className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-3 sm:gap-5">
                    {section.worked.map((item) => (
                      <li key={item} className={`${CARD_LIGHT} ${BODY}`}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {section.changedHeading ? (
                    <p className={`${EYEBROW} mt-12 sm:mt-16`}>
                      {section.changedHeading}
                    </p>
                  ) : null}
                  <div className="mt-6 flex flex-col gap-10 sm:mt-8">
                    {section.groups.map((group) => (
                      <div key={group.heading}>
                        <h3 className={H4}>{group.heading}</h3>
                        {/* Column labels, only once the two columns exist. */}
                        <div
                          aria-hidden="true"
                          className={`mt-4 hidden pb-3 sm:grid sm:grid-cols-2 sm:gap-10 ${META}`}
                        >
                          <span>Found</span>
                          <span>Changed</span>
                        </div>
                        <dl className="mt-4 flex flex-col sm:mt-0">
                          {group.rows.map((row) => (
                            <div
                              key={row.found}
                              // Baseline-aligned, so the two first lines sit on
                              // one line despite their different sizes.
                              className="grid gap-2 border-t border-line py-5 sm:grid-cols-2 sm:items-baseline sm:gap-10"
                            >
                              <dt className={META}>{row.found}</dt>
                              <dd className={BODY}>{row.changed}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            );

          case "foundations":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <p className={EYEBROW}>{section.heading}</p>
                  {section.body ? (
                    <p className={`mt-4 max-w-measure ${BODY}`}>
                      {section.body}
                    </p>
                  ) : null}
                  {/* Each board is its own white card on the section, with one
                      line under it. The wide board first, then the pair side
                      by side from lg, stretched to one height. */}
                  <div className={`flex flex-col gap-8 ${BLOCK}`}>
                    {section.wide?.image.src ? (
                      <Board
                        item={section.wide}
                        sizes="(max-width: 1051px) 100vw, 891px"
                      />
                    ) : null}
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-6">
                      {section.pair
                        .filter((item) => item.image.src)
                        .map((item) => (
                          <ZoomBoard
                            key={item.image.alt}
                            item={item}
                            sizes="(max-width: 1023px) 100vw, 430px"
                          />
                        ))}
                    </div>
                  </div>
                  {section.subheading ? (
                    <p className={`${EYEBROW} mt-12 sm:mt-16`}>
                      {section.subheading}
                    </p>
                  ) : null}
                  {section.subbody ? (
                    <p className={`mt-4 max-w-measure ${BODY}`}>
                      {section.subbody}
                    </p>
                  ) : null}
                  {/* Four screens: 2x2 below lg, one row of four from lg with
                      a tighter gap so the tiles sit near the services tiles'
                      width. Bottom-aligned so captions share a line. */}
                  <ul className="mx-auto mt-8 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4 lg:gap-4">
                    {section.langs.map((item) => (
                      <li key={item.image.alt}>
                        <ScreenTile
                          image={item.image}
                          sizes="(max-width: 1024px) 45vw, 440px"
                          bgClassName="bg-[#EFEFEF]"
                        />
                        {item.caption ? (
                          <p className="mt-3 text-center text-micro font-medium text-ink">
                            {item.caption}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            );

          case "wide":
            return (
              <Reveal key={key}>
                <section className={CARD}>
                  <p className={EYEBROW}>{section.heading}</p>
                  {section.body ? (
                    <p className={`mt-4 max-w-measure ${BODY}`}>
                      {section.body}
                    </p>
                  ) : null}
                  {/* A full-page capture, far taller than the card. The frame
                      caps the visible height so the top of the page shows and
                      the rest is reached through the lightbox, which scrolls.
                      Same white board as the Foundations section. */}
                  <figure className={BLOCK}>
                    {section.wide.image.src ? (
                      <ZoomableImage
                        image={{
                          ...section.wide.image,
                          src: section.wide.image.src,
                        }}
                        sizes="(max-width: 1051px) 100vw, 891px"
                        unoptimized={section.wide.image.src.endsWith(".svg")}
                        overlayClassName="bg-ink/80"
                        overlayFit="scroll"
                        hoverScale={false}
                        className={`flex w-full flex-col text-left ${BOARD_CARD}`}
                        imageWrapperClassName="block max-h-[360px] overflow-hidden rounded-[12px] border border-line sm:max-h-[600px] [&_img]:h-auto [&_img]:w-full"
                        after={<ExpandHint />}
                      />
                    ) : (
                      <ImageSlot image={section.wide.image} />
                    )}
                    {section.wide.caption ? (
                      <figcaption className={CAPTION}>
                        {section.wide.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                  {section.closing ? (
                    <p className="mt-10 max-w-measure text-reflection sm:mt-12">
                      {section.closing}
                    </p>
                  ) : null}
                </section>
              </Reveal>
            );

          case "outcome":
            return (
              <Reveal key={key}>
                <section
                  className={`relative ${DARK}`}
                  style={{ backgroundColor: PURPLE }}
                >
                  <p className="text-eyebrow uppercase text-muted">
                    {section.heading}
                  </p>
                  {section.body ? (
                    <p className={`mt-6 max-w-measure ${BODY} sm:mt-8`}>
                      <MarkedText text={section.body} phrase={section.mark} />
                    </p>
                  ) : null}
                  <StaggerReveal
                    as="dl"
                    className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-10"
                  >
                    {section.stats.map((stat) => (
                      // Reversed so the figure reads first while the markup
                      // keeps term-then-definition order.
                      <div key={stat.label} className="flex flex-col-reverse">
                        <dt className="mt-3 text-micro text-white/70">
                          {stat.label}
                        </dt>
                        <dd className="text-stat text-white">
                          <StatValue value={stat.value} />
                        </dd>
                      </div>
                    ))}
                  </StaggerReveal>
                  {section.statsNote ? (
                    <p className="mt-4 text-micro text-white/70">
                      {section.statsNote}
                    </p>
                  ) : null}

                  {section.evidence ? (
                    // The card is the link when it has one: whole surface
                    // clickable, the external mark shown on the label row.
                    <EvidenceCard evidence={section.evidence} />
                  ) : null}

                  {section.closing ? (
                    <p className="mt-6 max-w-measure text-reflection text-white">
                      {section.closing}
                    </p>
                  ) : null}
                </section>
              </Reveal>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
