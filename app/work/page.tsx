import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CardImage from "@/components/case/CardImage";
import PillButton from "@/components/PillButton";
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

        {/* One full-width card per project, stacked. */}
        <div className="mt-10 flex flex-col gap-5 sm:mt-14 sm:gap-6">
          {publishedCases.map((study) => (
            <Reveal key={study.slug}>
              <article className="rounded-card bg-white px-6 py-10 sm:px-12 sm:py-14">
                <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
                  <div>
                    <h2 className="text-subtitle">{study.name}</h2>
                    <p className="mt-2 min-h-[2lh] text-body text-muted">
                      {study.cardLabel ?? study.tagline}
                    </p>
                    <p className="mt-6 text-micro text-subtle">
                      {study.meta.timeline} · {study.meta.platform}
                    </p>
                  </div>
                  <CardImage
                    image={study.hero}
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </div>

                {/* Below the image rather than beside the copy, so it sits in
                    the same place here as it does on the homepage grid. */}
                <div className="mt-8 sm:mt-10">
                  <PillButton href={`/${study.slug}`}>Read case</PillButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
