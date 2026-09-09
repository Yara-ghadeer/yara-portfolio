import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import ImageSlot from "@/components/case/ImageSlot";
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

        {/* One full-width card per project, stacked 24px apart. The whole
            card is the link: it lifts on hover, the Read case label underlines
            and its arrow slides right, and the keyboard ring follows the
            card's own corners. The image bleeds to the card edge on its side
            and is clipped by the card radius; direction alternates from lg. */}
        <div className="mt-10 flex flex-col gap-6 sm:mt-14">
          {publishedCases.map((study, i) => {
            // Msool and WatPay: image right. Banzeeni: image left. Below lg
            // the image always sits above the text.
            const imageRight = i % 2 === 0;
            return (
              <Reveal key={study.slug}>
                <Link
                  href={`/${study.slug}`}
                  aria-label={`${study.name} — read the case study`}
                  className="group block overflow-hidden rounded-card bg-white transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(23,23,23,0.08)] focus-visible:rounded-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <article
                    className={`grid lg:items-center ${
                      imageRight
                        ? "lg:grid-cols-[2fr_3fr]"
                        : "lg:grid-cols-[3fr_2fr]"
                    }`}
                  >
                    {/* 5:4 image column, edge to edge, cropped to cover. */}
                    <div
                      className={`relative aspect-[5/4] w-full ${
                        imageRight ? "lg:order-last" : ""
                      }`}
                    >
                      {study.hero.src ? (
                        <Image
                          src={study.hero.src}
                          alt={study.hero.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 660px"
                          quality={100}
                          className="object-cover"
                        />
                      ) : (
                        <ImageSlot
                          image={study.hero}
                          sizes="(max-width: 1024px) 100vw, 660px"
                          className="h-full"
                        />
                      )}
                    </div>
                    <div className="self-center px-6 py-10 sm:px-12 sm:py-14">
                      <h2 className="text-cardtitle">{study.name}</h2>
                      <p className="mt-3 min-h-[2lh] text-balance text-cardtag text-muted">
                        {study.cardLabel ?? study.tagline}
                      </p>
                      <p className="mt-7 text-cardmeta text-subtle">
                        {[study.meta.role, study.meta.timeline].join(" · ")}
                      </p>
                      {/* Presentational: the whole card is already the link. */}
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
                  </article>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
