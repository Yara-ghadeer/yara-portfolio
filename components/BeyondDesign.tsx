import Reveal from "./Reveal";
import { beyondDesign } from "@/content/site";

export default function BeyondDesign() {
  return (
    <section className="mx-auto max-w-shell px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <div className="overflow-hidden rounded-card bg-white py-14 sm:py-20">
          <div className="px-6 text-center sm:px-12">
            <h2 className="text-[34px] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[50px] lg:text-[60px]">
              {beyondDesign.heading}
            </h2>
            <p className="mt-3 text-[16px] text-ink/70 sm:mt-4 sm:text-[19px]">
              {beyondDesign.subtext}
            </p>
          </div>

          {/* Drag or swipe horizontally — cards run past the card edge on purpose. */}
          <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:mt-14 sm:gap-6 sm:px-12">
            {beyondDesign.cards.map((card) => (
              <article
                key={card.title}
                className="flex w-[280px] shrink-0 snap-start flex-col rounded-card bg-card px-7 py-9 text-white sm:w-[340px] sm:px-9 sm:py-11"
              >
                <h3 className="text-[17px] font-medium leading-[1.35] text-white/55 sm:text-[19px]">
                  {card.title}
                </h3>
                <p className="mt-7 text-[16px] leading-[1.6] sm:mt-9 sm:text-[18px]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
