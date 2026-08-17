import Reveal from "./Reveal";
import { beyondDesign } from "@/content/site";

export default function BeyondDesign() {
  return (
    <section className="mx-auto max-w-shell px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <div className="overflow-hidden rounded-card bg-white py-14 sm:py-20">
          <div className="px-6 text-center sm:px-12">
            <h2 className="text-display">{beyondDesign.heading}</h2>
            <p className="mt-3 text-body sm:mt-4">{beyondDesign.subtext}</p>
          </div>

          {/* Drag or swipe horizontally — cards run past the card edge on purpose. */}
          <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:mt-14 sm:gap-6 sm:px-12">
            {beyondDesign.cards.map((card) => (
              <article
                key={card.title}
                className="flex w-[280px] shrink-0 snap-start flex-col rounded-card bg-card px-7 py-9 sm:w-[340px] sm:px-9 sm:py-11"
              >
                <h3 className="text-micro text-muted">{card.title}</h3>
                <p className="mt-7 text-micro text-white sm:mt-9">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
