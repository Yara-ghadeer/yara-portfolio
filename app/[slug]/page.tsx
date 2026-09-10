import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import path from "node:path";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseHero from "@/components/case/CaseHero";
import RevealMode from "@/components/RevealMode";
import SectionCard from "@/components/case/SectionCard";
import ImageSlot from "@/components/case/ImageSlot";
import ImageCard, { CARD_WIDE } from "@/components/case/ImageCard";
import ScreenPairCard from "@/components/case/ScreenPairCard";
import IntroSection from "@/components/case/IntroSection";
import CaseSections from "@/components/case/CaseSections";
import SolutionRows from "@/components/case/SolutionRows";
import NextCase from "@/components/case/NextCase";
import ApproachGrid from "@/components/case/ApproachGrid";
import StaggerReveal from "@/components/case/StaggerReveal";

/** The outcome figures. Only opted-in cases get the staggered reveal. */
function StatList({
  reveal,
  className,
  children,
}: {
  reveal: boolean;
  className: string;
  children: React.ReactNode;
}) {
  if (!reveal) return <dl className={className}>{children}</dl>;
  return (
    <StaggerReveal as="dl" className={className}>
      {children}
    </StaggerReveal>
  );
}
import Segments from "@/components/case/Segments";
import Highlight from "@/components/case/Highlight";
import { cases, caseBySlug, caseDescription } from "@/content/cases";
import { profile } from "@/content/site";

/** True when a `/public` asset is on disk at build time, so a block whose
 *  board has not been exported yet shows an empty tile instead of a broken
 *  image. Runs on the server only. */
function publicFileExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

/** Every case in the content file gets a route; nothing else resolves. A case
 *  still in progress renders so it can be reviewed at its own URL, but it is
 *  marked noindex below and the homepage card does not link to it. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseBySlug(slug);
  if (!study) return {};

  const title = `${profile.name} — ${study.name} Case Study`;
  const description = caseDescription(study);

  return {
    title,
    description,
    // A case still in progress is shareable by URL but kept out of search and
    // out of the crawl, since nothing on the site links to it yet.
    ...(study.status === "in-progress"
      ? { robots: { index: false, follow: false } }
      : {}),
    // Each case study is canonical to its own URL, not the homepage it would
    // otherwise inherit from the root layout.
    alternates: { canonical: `/${slug}` },
    openGraph: {
      type: "article",
      url: `/${slug}`,
      title,
      description,
      // The project's own mockup, so a shared link previews the work itself.
      ...(study.hero.src
        ? {
            images: [
              {
                url: study.hero.src,
                width: study.hero.width,
                height: study.hero.height,
                alt: study.hero.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      // Stated rather than inherited, so the card carries the same artwork and
      // alt text as the Open Graph tags.
      ...(study.hero.src
        ? {
            images: [
              {
                url: study.hero.src,
                width: study.hero.width,
                height: study.hero.height,
                alt: study.hero.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseBySlug(slug);
  if (!study) notFound();

  const support = Array.isArray(study.problem.support)
    ? study.problem.support
    : [study.problem.support];
  const outcomeBody = Array.isArray(study.outcome.body)
    ? study.outcome.body
    : [study.outcome.body];

  return (
    <>
      <Nav />
      <main className="case-page mx-auto flex max-w-shell flex-col gap-5 px-5 pt-8 sm:gap-6 sm:px-8 sm:pt-12">
        <RevealMode
          mode={study.revealStyle === "sections" ? "section" : "scroll"}
        >
          <CaseHero study={study} />

          {study.introSection ? (
            <IntroSection intro={study.introSection} />
          ) : null}

          {study.sections?.length ? (
            <CaseSections sections={study.sections} />
          ) : null}

          {study.overview ? (
            <SectionCard label="Overview" labelStyle={study.labelStyle}>
              <div className="flex max-w-measure flex-col gap-5 text-body">
                {study.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </SectionCard>
          ) : null}

          {study.problem.statement || support.some(Boolean) ? (
            <SectionCard
              label={study.problem.label ?? "The Problem"}
              tone="dark"
              labelStyle={study.labelStyle}
            >
              <p className="max-w-measure text-title">
                {study.problem.statement}
              </p>
              {study.problem.highlight ? (
                <Highlight
                  text={study.problem.highlight}
                  fill={study.problem.highlightFill}
                />
              ) : null}
              <div className="mt-8 flex max-w-measure flex-col gap-5 text-body sm:mt-10">
                {support.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              {study.problem.segments ? (
                <Segments segments={study.problem.segments} />
              ) : null}
            </SectionCard>
          ) : null}

          {study.approach.length ? (
            <SectionCard
              label="My Approach"
              labelStyle={study.labelStyle}
              // Grid layout: close the section at the same gap that separates its
              // two rows, so the block doesn't trail off with extra space.
              className={study.approachLayout === "grid" ? "pb-10 sm:pb-8" : ""}
            >
              {study.approachLead ? (
                <p className="mb-10 max-w-measure text-bodysm sm:mb-12">
                  {study.approachLead}
                </p>
              ) : null}
              {study.approachLayout === "grid" ? (
                <ApproachGrid steps={study.approach} />
              ) : (
                <ol className="flex flex-col gap-12 sm:gap-16">
                  {study.approach.map((step, i) => (
                    <li key={step.title}>
                      {/* Same tokens as ApproachGrid (Msool): eyebrow number,
                          name-size bold heading, small body. */}
                      <span className="text-eyebrow uppercase text-subtle">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-name font-bold">{step.title}</h3>
                      <p className="mt-3 max-w-measure text-bodysm">
                        {step.body}
                      </p>
                      {step.personas ? (
                        <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6">
                          {step.personas.map((persona) => (
                            <div
                              key={persona.name}
                              className="rounded-[24px] bg-canvas px-6 py-8 sm:px-8"
                            >
                              <h4 className="text-name">{persona.name}</h4>
                              <p className="mt-1 text-micro text-subtle">
                                {persona.type}
                              </p>
                              <p className="mt-4 text-body">
                                {persona.summary}
                              </p>
                              <dl className="mt-5 flex flex-col gap-3 text-micro">
                                <div>
                                  <dt className="inline text-subtle">Wants </dt>
                                  <dd className="inline">{persona.wants}</dd>
                                </div>
                                <div>
                                  <dt className="inline text-subtle">
                                    Struggles with{" "}
                                  </dt>
                                  <dd className="inline">
                                    {persona.struggles}
                                  </dd>
                                </div>
                              </dl>
                            </div>
                          ))}
                        </div>
                      ) : null}
                      {/* Boards on the shared wide card (grey, 12px, hover
                          hint, lightbox), as on /banzeeni. Every card is the
                          full content width, so the tiles share one width. */}
                      {step.image?.src ? (
                        <div className="mt-8">
                          <ImageCard
                            image={{ ...step.image, src: step.image.src }}
                            variant="wide"
                            sizes="(max-width: 1051px) 100vw, 891px"
                          />
                        </div>
                      ) : step.image ? (
                        <ImageSlot
                          image={step.image}
                          className="mt-8"
                          sizes="(max-width: 1051px) 100vw, 891px"
                        />
                      ) : null}
                    </li>
                  ))}
                </ol>
              )}
            </SectionCard>
          ) : null}

          {study.solution.length ? (
            <SectionCard label="The Solution" labelStyle={study.labelStyle}>
              {study.solutionLead ? (
                <p className="mb-12 max-w-measure text-bodysm sm:mb-16">
                  {study.solutionLead}
                </p>
              ) : null}
              {study.solutionLayout === "rows" ? (
                <SolutionRows blocks={study.solution} />
              ) : (
                <div className="flex flex-col gap-12 sm:gap-16">
                  {/* Stacked like My Approach: number, heading, body, then the
                      screens full width beneath on the shared wide card, so
                      both sections share one tile width and no block has
                      empty space beside its image. */}
                  {study.solution.map((block, i) => (
                    <div key={block.title}>
                      <span className="text-eyebrow uppercase text-subtle">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-name font-bold">
                        {block.title}
                      </h3>
                      <p className="mt-3 max-w-measure text-bodysm">
                        {block.body}
                      </p>
                      {block.layout === "pair" &&
                      block.images.length >= 2 &&
                      block.images.length <= 4 ? (
                        <div className="mt-8">
                          {/* A screen whose export is not on disk yet keeps
                              its column as an empty outline. */}
                          <ScreenPairCard
                            images={block.images.map((image) =>
                              image.src && publicFileExists(image.src)
                                ? image
                                : { ...image, src: null },
                            )}
                            labels={block.screenLabels}
                          />
                        </div>
                      ) : (
                        <div className="mt-8 flex flex-col gap-5 sm:gap-6">
                          {block.images.map((image, j) => {
                            // One board, several labels: they spread under the
                            // phones on it. Several boards: one label each.
                            const labels =
                              block.screenLabels &&
                              (block.images.length === 1
                                ? block.screenLabels
                                : block.screenLabels[j] !== undefined
                                  ? [block.screenLabels[j]]
                                  : []);
                            return (
                              <div key={image.alt}>
                                {image.src && publicFileExists(image.src) ? (
                                  <ImageCard
                                    image={{ ...image, src: image.src }}
                                    variant="wide"
                                    sizes="(max-width: 1051px) 100vw, 891px"
                                  />
                                ) : (
                                  // Board not exported yet: the same grey card
                                  // at the same width, empty, so the block keeps
                                  // its shape and labels.
                                  <div
                                    data-placeholder="true"
                                    aria-hidden="true"
                                    className={CARD_WIDE}
                                  >
                                    <div className="aspect-[16/10] w-full" />
                                  </div>
                                )}
                                {labels?.length ? (
                                  <div
                                    className="mt-3 grid text-center text-micro text-ink"
                                    style={{
                                      gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))`,
                                    }}
                                  >
                                    {labels.map((label) => (
                                      <p key={label}>{label}</p>
                                    ))}
                                  </div>
                                ) : null}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>
          ) : null}

          {study.outroSection ? (
            <IntroSection intro={study.outroSection} />
          ) : null}

          {outcomeBody.some(Boolean) || study.outcome.stats?.length ? (
            <SectionCard
              label="The Outcome"
              tone="dark"
              labelStyle={
                study.outcome.background ? "eyebrow" : study.labelStyle
              }
              background={study.outcome.background}
              labelTone={study.outcome.background ? "white" : "muted"}
            >
              {study.outcome.stats?.length ? (
                <StatList
                  reveal={study.statScale === "large"}
                  className="mb-10 grid gap-8 sm:mb-12 sm:grid-cols-3 sm:gap-10"
                >
                  {study.outcome.stats.map((stat, i) => (
                    // Reversed so the figure reads first, while the markup keeps
                    // its term-then-definition order. One label, not two.
                    <div
                      key={`${stat.label}-${i}`}
                      className="flex flex-col-reverse"
                    >
                      <dt className="mt-3 text-micro text-muted">
                        {stat.label}
                      </dt>
                      <dd
                        className={
                          study.statScale === "large"
                            ? "text-stat"
                            : "text-title"
                        }
                      >
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </StatList>
              ) : null}
              {/* On a solid band the copy sits on the Banzeeni Outcome scale:
                  small body, then the reflection closer at 1.3× body. */}
              <div
                className={`flex max-w-measure flex-col gap-5 ${
                  study.outcome.background ? "text-bodysm" : "text-body"
                }`}
              >
                {outcomeBody.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              {study.outcome.closing ? (
                <p className="mt-6 max-w-measure text-reflection text-white">
                  {study.outcome.closing}
                </p>
              ) : null}
            </SectionCard>
          ) : null}
        </RevealMode>

        {/* Outside RevealMode: the next-case card is navigation, not part of
            the story, so it is visible without scrolling into it. */}
        <NextCase slug={slug} />
      </main>
      <Footer />
    </>
  );
}
