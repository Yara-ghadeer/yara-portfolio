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
  // The og image comes from app/work/opengraph-image.png, the same artwork the
  // home page uses — a nested route does not inherit the root one.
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
            card's own corners. Text left, image right from lg. */}
        <div className="mt-10 flex flex-col gap-6 sm:mt-14">
          {publishedCases.map((study) => (
            <Reveal key={study.slug}>
              <Link
                href={`/${study.slug}`}
                aria-label={`${study.name} — read the case study`}
                className="group block overflow-hidden rounded-card bg-white transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(23,23,23,0.08)] focus-visible:rounded-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <article className="grid lg:grid-cols-[2fr_3fr] lg:items-center">
                  {/* Image right from lg, above the text below it. A 5:4 box
                      inside 32px of padding, the mockup contained so nothing
                      is cropped; the card's height follows the box. */}
                  <div className="p-8 lg:order-last">
                    <div className="relative aspect-[5/4] w-full">
                      {study.hero.src ? (
                        <Image
                          src={study.hero.src}
                          alt={study.hero.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 600px"
                          quality={100}
                          // Banzeeni's cover carries empty pixels down its
                          // right side, so its phones stop short of where the
                          // other three end. Nudging the artwork right lines
                          // that edge up; only the transparent margin leaves
                          // the box, and only from lg, where the image sits
                          // beside the text. Centred as before on mobile.
                          className={`object-contain ${
                            study.slug === "banzeeni"
                              ? "lg:translate-x-[17.5%]"
                              : ""
                          }`}
                        />
                      ) : (
                        <ImageSlot
                          image={study.hero}
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="h-full"
                        />
                      )}
                    </div>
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
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
