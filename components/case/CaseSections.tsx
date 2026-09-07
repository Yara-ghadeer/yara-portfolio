import Image from "next/image";
import Reveal from "../Reveal";
import ImageSlot from "./ImageSlot";
import ImageCard from "./ImageCard";
import { HighlightChip } from "./Highlight";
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
const CARD = "rounded-card bg-white px-6 py-12 text-ink sm:px-12 sm:py-16";
const DARK = "rounded-card px-6 py-12 text-white sm:px-12 sm:py-16";

/** Msool: `max-w-[860px] text-title` — its largest in-section statement. */
const H2 = "max-w-[860px] text-title";
/** Msool: `mt-3 text-subtitle` on solution block headings. */
const H3 = "text-subtitle";
/** Msool: `mt-3 text-name font-bold` on approach step titles. */
const H4 = "text-name font-bold";
/** Msool: `mb-10 max-w-[720px] text-bodysm` on section lead lines. */
const LEAD = "mt-6 max-w-[720px] text-bodysm sm:mt-8";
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
const QUOTE = "text-body text-statement";
/** IntroSection's caption treatment. */
const CAPTION = "mt-4 text-micro text-subtle";
/** Msool: content sits `mt-6 sm:mt-8` under its label; blocks `mt-10 sm:mt-12`. */
const BLOCK = "mt-10 sm:mt-12";

function Caption({
  item,
  sizes,
  imageClassName = "",
}: {
  item: CaptionedImage;
  sizes?: string;
  /** Extra classes on the image itself — a frame, for instance. */
  imageClassName?: string;
}) {
  return (
    <div>
      <ImageSlot image={item.image} sizes={sizes} className={imageClassName} />
      {item.caption ? <p className={CAPTION}>{item.caption}</p> : null}
    </div>
  );
}

function Head({ heading, body }: { heading: string; body?: string }) {
  return (
    <>
      <h2 className={H2}>{heading}</h2>
      {body ? <p className={LEAD}>{body}</p> : null}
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
                        <h3 className={QUOTE}>{card.quote}</h3>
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
                        <h3 className={`mt-4 ${QUOTE}`}>
                          {section.spotlight.quote}
                        </h3>
                        <p className={`mt-6 ${META}`}>
                          {section.spotlight.name}
                        </p>
                        <p className={`mt-4 max-w-[720px] ${BODY}`}>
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
                      <p className={`mt-4 max-w-[720px] ${BODY}`}>
                        {section.closing}
                      </p>
                      {section.closingReflection ? (
                        <p className={`mt-6 max-w-[720px] ${BODY}`}>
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
                      <ul className="mt-6 flex max-w-[720px] flex-col gap-3">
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
                <section className={DARK} style={{ backgroundColor: PURPLE }}>
                  {/* Msool's dark section labels its statement with an eyebrow
                      (SectionCard, labelStyle "eyebrow"), not a heading. */}
                  <p className="text-eyebrow uppercase text-muted">
                    {section.heading}
                  </p>
                  {/* The statement is the section's heading. 700px, not the
                      usual 860, so it breaks after the first sentence. */}
                  <h2 className="mt-6 max-w-[700px] text-title sm:mt-8">
                    {section.statement}
                  </h2>
                  <p className={`mt-8 max-w-[720px] ${BODY} sm:mt-10`}>
                    {section.body}
                  </p>
                  {section.pill ? (
                    <div className="mt-6">
                      <Pill lines={section.pill} />
                    </div>
                  ) : null}
                  {section.bodyAfter ? (
                    <p className={`mt-6 max-w-[720px] ${BODY}`}>
                      <MarkedText
                        text={section.bodyAfter}
                        phrase={section.mark}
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
                    <div className={`mt-4 flex max-w-[720px] flex-col gap-4 ${BODY}`}>
                      {body.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                  <ul className={`grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 ${BLOCK}`}>
                    {section.items.map((item) => (
                      <li key={item.image.alt}>
                        {item.image.src ? (
                          <ImageCard
                            image={{ ...item.image, src: item.image.src }}
                            sizes="(max-width: 640px) 100vw, 420px"
                          />
                        ) : (
                          <ImageSlot image={item.image} sizes="420px" />
                        )}
                        {item.caption ? (
                          <p className={CAPTION}>{item.caption}</p>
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
                  <h2 className={H2}>{section.heading}</h2>
                  {section.body ? (
                    <p className={LEAD}>
                      <MarkedText text={section.body} phrase={section.mark} />
                    </p>
                  ) : null}
                  {section.fanHeading ? (
                    <p className={`${EYEBROW} ${BLOCK}`}>{section.fanHeading}</p>
                  ) : null}
                  {section.fanBody ? (
                    <p className={`mt-4 max-w-[720px] ${BODY}`}>
                      {section.fanBody}
                    </p>
                  ) : null}
                  {/* One column per role, the same tile as the services grid.
                      Stacks full width below lg. */}
                  <ul
                    className={`grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6 ${
                      section.fanHeading || section.fanBody ? "mt-6 sm:mt-8" : BLOCK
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
                    <div className="mt-12 rounded-[24px] bg-canvas p-6 sm:mt-16 sm:p-12">
                      {/* Eyebrow, copy and tile share one 640px column, so the
                          tile's left edge lines up with the text above it. */}
                      <div className="max-w-[640px]">
                        <p className={EYEBROW}>{section.note.title}</p>
                        <p className={`mt-4 ${BODY}`}>{section.note.body}</p>
                        <div className="mt-6">
                          <ScreenTile
                            image={section.note.image}
                            sizes="(max-width: 640px) 100vw, 640px"
                          />
                        </div>
                      </div>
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
                    <p className={`mt-4 max-w-[720px] ${BODY}`}>{section.lead}</p>
                  ) : null}
                  <div className={BLOCK}>
                    {section.wide.image.src ? (
                      <ImageCard
                        image={{ ...section.wide.image, src: section.wide.image.src }}
                        sizes="(max-width: 1051px) 90vw, 800px"
                        variant="wide"
                      />
                    ) : (
                      <ImageSlot image={section.wide.image} />
                    )}
                    {section.wide.caption ? (
                      <p className={CAPTION}>{section.wide.caption}</p>
                    ) : null}
                  </div>
                  {section.columnsLabel ? (
                    <p className={`${EYEBROW} ${BLOCK}`}>{section.columnsLabel}</p>
                  ) : null}
                  <div
                    className={`grid gap-8 sm:grid-cols-3 sm:gap-10 ${
                      section.columnsLabel ? "mt-6 sm:mt-8" : BLOCK
                    }`}
                  >
                    {section.columns.map((column) => (
                      <div key={column.title}>
                        <h3 className="text-bodysm font-bold">
                          <HighlightChip bgClassName="bg-[color:var(--bz-purple)]">
                            {column.title}
                          </HighlightChip>
                        </h3>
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
                    <h3 className={`${H3} ${BLOCK}`}>
                      {section.workedHeading}
                    </h3>
                  ) : null}
                  <ul className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-3 sm:gap-5">
                    {section.worked.map((item) => (
                      <li key={item} className={`${CARD_LIGHT} ${BODY}`}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {section.changedHeading ? (
                    <h3 className="mt-12 text-subtitle sm:mt-16">
                      {section.changedHeading}
                    </h3>
                  ) : null}
                  <div className="mt-6 flex flex-col gap-10 sm:mt-8">
                    {section.groups.map((group) => (
                      <div key={group.heading}>
                        <h4 className={H4}>{group.heading}</h4>
                        <dl className="mt-4 flex flex-col">
                          {group.rows.map((row) => (
                            <div
                              key={row.found}
                              className="grid gap-2 border-t border-line py-5 sm:grid-cols-2 sm:gap-10"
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
                  <Head heading={section.heading} body={section.body} />
                  {/* One board per card, stacked: white on the grey, framed
                      by the same line the screens use. No label of its own —
                      each board carries its title in the artwork. */}
                  <div className={`flex flex-col gap-8 ${BLOCK}`}>
                    {[...section.pair, ...(section.wide ? [section.wide] : [])]
                      .filter((item) => item.image.src)
                      .map((item) => (
                        <figure
                          key={item.image.alt}
                          className="rounded-[24px] bg-[#F2F1F6] p-10"
                        >
                          <div className="flex justify-center">
                            <Image
                              src={item.image.src ?? ""}
                              alt={item.image.alt}
                              width={item.image.width}
                              height={item.image.height}
                              sizes="(max-width: 1051px) 100vw, 811px"
                              unoptimized={item.image.src?.endsWith(".svg")}
                              className="h-auto w-full rounded-[12px] border border-line bg-white"
                            />
                          </div>
                        </figure>
                      ))}
                  </div>
                  {section.subheading ? (
                    <h3 className="mt-12 text-subtitle sm:mt-16">
                      {section.subheading}
                    </h3>
                  ) : null}
                  {section.subbody ? (
                    <p className={`mt-4 max-w-[720px] ${BODY}`}>
                      {section.subbody}
                    </p>
                  ) : null}
                  <ul className="mt-8 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
                    {section.langs.map((item) => (
                      <li key={item.image.alt}>
                        <Caption
                          item={item}
                          sizes="(max-width: 1024px) 45vw, 22vw"
                          imageClassName="border border-line"
                        />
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
                  <Head heading={section.heading} body={section.body} />
                  {/* Same card as the foundation boards. The screenshot is a
                      full-page capture, so the white frame is capped at 600px
                      and clips it: the top of the page shows, the rest is cut.
                      overflow-hidden on the frame keeps the crop inside the
                      12px radius. */}
                  <figure className={`rounded-[24px] bg-[#F2F1F6] p-10 ${BLOCK}`}>
                    <div className="flex justify-center">
                      <div className="w-full max-h-[600px] overflow-hidden rounded-[12px] border border-line bg-white">
                        {section.wide.image.src ? (
                          <Image
                            src={section.wide.image.src}
                            alt={section.wide.image.alt}
                            width={section.wide.image.width}
                            height={section.wide.image.height}
                            sizes="(max-width: 1051px) 100vw, 811px"
                            unoptimized={section.wide.image.src.endsWith(".svg")}
                            className="h-auto w-full"
                          />
                        ) : null}
                      </div>
                    </div>
                    {section.wide.caption ? (
                      <figcaption className={`mt-4 ${META_DARK}`}>
                        {section.wide.caption}
                      </figcaption>
                    ) : null}
                  </figure>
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
                  <h2 className={H2}>{section.heading}</h2>
                  {section.body ? (
                    <p className={`mt-6 max-w-[720px] ${BODY} sm:mt-8`}>
                      <MarkedText text={section.body} phrase={section.mark} />
                    </p>
                  ) : null}
                  <StaggerReveal
                    as="dl"
                    className={`grid gap-8 sm:grid-cols-4 sm:gap-10 ${BLOCK}`}
                  >
                    {section.stats.map((stat) => (
                      // Reversed so the figure reads first while the markup
                      // keeps term-then-definition order.
                      <div key={stat.label} className="flex flex-col-reverse">
                        <dt className={`mt-3 ${META_DARK}`}>{stat.label}</dt>
                        <dd className="text-stat">{stat.value}</dd>
                      </div>
                    ))}
                  </StaggerReveal>

                  {section.evidence ? (
                    <div className="mt-10 rounded-[24px] bg-white/[0.08] p-8">
                      <p className={META_DARK}>{section.evidence.label}</p>
                      <p className={`mt-4 ${BODY}`}>{section.evidence.quote}</p>
                      {section.evidence.source ? (
                        <p className={`mt-4 ${META_DARK}`}>
                          {section.evidence.source}
                        </p>
                      ) : null}
                    </div>
                  ) : null}

                  {section.extraStats?.length ? (
                    <dl className="mt-10 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2 sm:gap-10">
                      {section.extraStats.map((stat) => (
                        <div key={stat.label} className="flex flex-col-reverse">
                          <dt className={`mt-3 ${META_DARK}`}>{stat.label}</dt>
                          <dd className="text-stat">{stat.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {section.note ? (
                    <div className="mt-12 sm:mt-16">
                      {section.noteHeading ? (
                        <h3 className={H3}>{section.noteHeading}</h3>
                      ) : null}
                      <p className={`mt-4 max-w-[720px] ${BODY}`}>
                        {section.note}
                      </p>
                    </div>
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
