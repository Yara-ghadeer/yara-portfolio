import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CaseHero from "@/components/case/CaseHero";
import RevealMode from "@/components/RevealMode";
import SectionCard from "@/components/case/SectionCard";
import ImageSlot from "@/components/case/ImageSlot";
import ImageCard from "@/components/case/ImageCard";
import IntroSection from "@/components/case/IntroSection";
import CaseSections from "@/components/case/CaseSections";
import SolutionRows from "@/components/case/SolutionRows";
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
import {
  cases,
  caseBySlug,
  caseDescription,
  imageShape,
} from "@/content/cases";
import { profile } from "@/content/site";

/** Only the four known slugs render; anything else 404s. */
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
      <main className="mx-auto flex max-w-shell flex-col gap-5 px-5 pt-8 sm:gap-6 sm:px-8 sm:pt-12">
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
                <Highlight text={study.problem.highlight} />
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
                <div className="flex flex-col gap-14 sm:gap-20">
                  {study.solution.map((block, i) => {
                    // A block's shape comes from its first screen; stacked screens
                    // in one block are always the same shape in practice.
                    const shape = imageShape(block.images[0]);

                    // Wide boards break out of the two-column layout entirely: the
                    // text sits above and the image takes the full card width.
                    if (shape === "wide") {
                      return (
                        <div key={block.title}>
                          {study.accent ? (
                            <span
                              className="mb-3 block text-eyebrow uppercase"
                              style={{ color: study.accent }}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          ) : null}
                          <h3 className="text-subtitle">{block.title}</h3>
                          <p className="mt-4 max-w-[640px] text-body">
                            {block.body}
                          </p>
                          <div className="mt-8 flex flex-col gap-5 sm:gap-6">
                            {block.images.map((image) => (
                              <ImageSlot
                                key={image.alt}
                                image={image}
                                zoomable
                                sizes="(max-width: 1051px) 100vw, 891px"
                              />
                            ))}
                          </div>
                        </div>
                      );
                    }

                    // Everything else alternates. The image column is the larger of
                    // the two; a lone upright screen is capped so it isn't stretched.
                    const imageFirst = i % 2 === 1;
                    return (
                      <div
                        key={block.title}
                        className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14"
                      >
                        <div
                          className={`lg:basis-[40%] ${imageFirst ? "lg:order-2" : ""}`}
                        >
                          {study.accent ? (
                            <span
                              className="mb-3 block text-eyebrow uppercase"
                              style={{ color: study.accent }}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          ) : null}
                          <h3 className="text-subtitle">{block.title}</h3>
                          <p className="mt-4 text-body">{block.body}</p>
                        </div>
                        <div
                          className={`flex flex-col gap-5 lg:basis-[60%] ${imageFirst ? "lg:order-1" : ""}`}
                        >
                          {block.images.map((image) => (
                            <ImageSlot
                              key={image.alt}
                              image={image}
                              zoomable
                              className={
                                shape === "tall" ? "mx-auto max-w-[420px]" : ""
                              }
                              sizes="(max-width: 1024px) 100vw, 570px"
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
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
              labelStyle={study.labelStyle}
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
              <div className="flex max-w-measure flex-col gap-5 text-body">
                {outcomeBody.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </SectionCard>
          ) : null}
        </RevealMode>
      </main>
      <Footer />
    </>
  );
}
