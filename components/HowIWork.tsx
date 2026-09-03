import CardImage from "./case/CardImage";
import ImageSlot from "./case/ImageSlot";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { howIWork } from "@/content/site";

/**
 * Bleeding the artwork out of the card's bottom-right corner, rather than
 * boxing it.
 *
 * The card carries a minimum height at every width, not just from md: without
 * one, a mobile card collapses to about 256px and a 120%-wide composite rides
 * straight over the title and the description. `wide` sizes a landscape composite by width — 120% of the card on
 * mobile, 110% from md — and `phone` sizes an upright screen to 55% of the
 * card's height. Both hang 8% past the right edge and 6% past the bottom, and
 * the card's overflow-hidden does the cropping.
 */
const BLEED = {
  wide: "absolute -bottom-[6%] -right-[8%] w-[120%] md:w-[110%] [&_img]:h-auto [&_img]:w-full [&_img]:rounded-none",
  phone:
    "absolute -bottom-[6%] -right-[8%] h-[55%] [&_img]:h-full [&_img]:w-auto [&_img]:rounded-none",
} as const;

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
            <article className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-card bg-white px-6 py-10 sm:px-10 sm:py-12 md:min-h-[560px]">
              {/* z-10 keeps the copy and the button clear of the bleeding
                  artwork, which is painted behind them. */}
              <h3 className="relative z-10 text-subtitle">{item.name}</h3>
              <p className="relative z-10 mt-3 min-h-[2lh] text-xl leading-snug text-[#9A9A9A] md:text-[22px]">
                {item.label}
              </p>

              {item.bleed ? (
                <div className={`pointer-events-none ${BLEED[item.bleed]}`}>
                  <ImageSlot
                    image={item.image}
                    sizes="(max-width: 768px) 120vw, 460px"
                  />
                </div>
              ) : (
                <CardImage
                  image={item.image}
                  className="mt-8"
                  sizes="(max-width: 768px) 100vw, 420px"
                />
              )}

              {/* mt-auto pins the button to the bottom, so the buttons line up
                  even when the taglines wrap to different depths. */}
              <div className="relative z-10 mt-auto pt-8">
                <PillButton href={item.href}>{item.cta}</PillButton>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
