import CardImage from "./case/CardImage";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { howIWork } from "@/content/site";

export default function HowIWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-shell px-5 pb-24 sm:px-8 sm:pb-32"
    >
      <Reveal>
        <h2 className="text-display">{howIWork.heading}</h2>
        <p className="mt-3 text-body sm:mt-4">{howIWork.subtext}</p>
      </Reveal>

      {/* Even 2x2 on desktop, single column on mobile. */}
      <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
        {howIWork.cases.map((item) => (
          <Reveal key={item.name} className="h-full">
            <article className="flex h-full flex-col rounded-card bg-white px-6 py-10 sm:px-10 sm:py-12">
              <h3 className="text-subtitle">{item.name}</h3>
              {/* Two line-boxes reserved, so a one-line label and a two-line label
                  give the same card height across the grid. */}
              <p className="mt-3 min-h-[2lh] text-balance text-xl leading-snug text-[#9A9A9A] md:text-[22px]">
                {item.label}
              </p>

              {/* The same role and timeline line /work carries, on the shared
                  card tokens so the two pages read identically. */}
              <p className="mt-4 text-cardmeta text-subtle">{item.meta}</p>

              {/* Optimised, but at full quality: these are mockups with legible
                  UI text, and the default 75 blurs it. */}
              <CardImage
                image={item.image}
                fit={item.fit}
                className="mt-8"
                quality={100}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />

              {/* mt-auto pins the button to the bottom, so the buttons line up
                  even when the taglines wrap to different depths. */}
              <div className="mt-auto pt-8">
                {item.status === "in-progress" ? (
                  // Same pill geometry as PillButton, but inert: light grey,
                  // grey text, no hover, default cursor. The card is not a link.
                  <span
                    aria-disabled="true"
                    className="inline-flex h-[52px] cursor-default select-none items-center justify-center rounded-full bg-[#E5E5EA] px-6 text-[17px] font-medium text-subtle sm:h-[62px] sm:px-[26px] sm:text-[20px] sm:tracking-[-0.015em]"
                  >
                    In progress
                  </span>
                ) : (
                  <PillButton href={item.href}>{item.cta}</PillButton>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
