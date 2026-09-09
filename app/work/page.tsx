import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import CardImage from "@/components/case/CardImage";
import Reveal from "@/components/Reveal";
import { publishedCases } from "@/content/cases";
import { profile, work } from "@/content/site";

export const metadata: Metadata = {
  title: `${profile.name} — Work`,
  description:
    "Case studies in property SaaS, on-demand logistics, fintech, and commerce — from research and structure through to shipped product.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
    title: `${profile.name} — Work`,
    description:
      "Selected case studies in property SaaS, on-demand logistics, fintech, and commerce.",
  },
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-shell px-5 pt-8 sm:px-8 sm:pt-12">
        <Reveal>
          <h1 className="text-display">{work.heading}</h1>
          <p className="mt-3 text-body sm:mt-4">{work.subtext}</p>
        </Reveal>

        {/* One full-width card per project, stacked. The whole card is the
            link: it lifts on hover, the arrow after the title slides right,
            and the keyboard ring follows the card's own corners. */}
        <div className="mt-10 flex flex-col gap-5 sm:mt-14 sm:gap-6">
          {publishedCases.map((study) => (
            <Reveal key={study.slug}>
              <Link
                href={`/${study.slug}`}
                aria-label={`${study.name} — read the case study`}
                className="group block rounded-card bg-white px-6 py-10 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(23,23,23,0.08)] focus-visible:rounded-card motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:px-12 sm:py-14"
              >
                <article className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
                  <div className="self-center">
                    <h2 className="text-cardtitle">{study.name}</h2>
                    <p className="mt-3 min-h-[2lh] text-balance text-cardtag text-muted">
                      {study.cardLabel ?? study.tagline}
                    </p>
                    <p className="mt-7 text-cardmeta text-subtle">
                      {[study.meta.role, study.meta.timeline].join(" · ")}
                    </p>
                    {/* The card's one affordance, a plain text link: the label
                        underlines and the arrow slides right as the card lifts.
                        Presentational only — the whole card is already the link. */}
                    <span className="mt-5 inline-flex items-center gap-2 text-[16px] font-medium leading-none text-ink">
                      <span className="underline-offset-4 group-hover:underline group-focus-visible:underline">
                        Read case
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[18px] transition-transform duration-300 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      >
                        →
                      </span>
                    </span>
                  </div>
                  {/* Capped at 460px tall on desktop (4:3 of 613px) and centred
                      in its column, so a wide shell does not grow the card. */}
                  <CardImage
                    image={study.hero}
                    sizes="(max-width: 1024px) 100vw, 613px"
                    className="lg:max-w-[613px] lg:justify-self-center"
                  />
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
