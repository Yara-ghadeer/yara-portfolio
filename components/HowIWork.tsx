import ImageSlot from "./case/ImageSlot";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { howIWork } from "@/content/site";

export default function HowIWork() {
  return (
    <section id="work" className="mx-auto max-w-shell px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <h2 className="text-display">{howIWork.heading}</h2>
        <p className="mt-3 text-body sm:mt-4">{howIWork.subtext}</p>
      </Reveal>

      {/* Even 2x2 on desktop, single column on mobile. */}
      <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
        {howIWork.cases.map((item) => (
          <Reveal key={item.name}>
            <article className="flex h-full flex-col rounded-card bg-white px-6 py-10 sm:px-10 sm:py-12">
              <h3 className="text-subtitle">{item.name}</h3>
              <p className="mt-2 text-body text-muted">{item.label}</p>

              <ImageSlot
                image={item.image}
                className="mt-8"
                sizes="(max-width: 768px) 100vw, 480px"
              />

              {/* mt-auto keeps the buttons aligned when taglines wrap differently. */}
              <div className="mt-8 pt-2">
                <PillButton href={item.href}>{item.cta}</PillButton>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
