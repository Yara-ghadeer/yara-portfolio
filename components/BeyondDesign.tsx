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

          <div className="mt-10 sm:mt-14">
            <Marquee cards={beyondDesign.cards} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
