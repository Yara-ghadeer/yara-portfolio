import Marquee from "./Marquee";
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

          {/* Below lg: the drifting scroller. From lg: an even 2x2 grid, each
              card the full width of its column. */}
          <div className="mt-10 sm:mt-14 lg:hidden">
            <Marquee cards={beyondDesign.cards} />
          </div>
          <div className="hidden px-12 lg:mt-14 lg:grid lg:grid-cols-2 lg:gap-6">
            {beyondDesign.cards.map((card) => (
              <article
                key={card.title}
                className="gradient-card flex flex-col rounded-[40px] px-12 py-16 text-white"
              >
                <p className="text-micro text-muted">{card.title}</p>
                <p className="mt-9 text-micro">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
