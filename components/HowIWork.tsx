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

      {/* Featured case */}
      <Reveal>
        <article className="mt-10 overflow-hidden rounded-card bg-white px-6 py-10 sm:mt-14 sm:px-12 sm:py-14">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="text-subtitle">{howIWork.featured.name}</h3>
              <p className="mt-2 text-body text-muted">{howIWork.featured.label}</p>
              <p className="mt-8 max-w-md text-body sm:mt-12">
                {howIWork.featured.description}
              </p>
              <div className="mt-8 sm:mt-12">
                <PillButton href={howIWork.featured.href}>
                  {howIWork.featured.cta}
                </PillButton>
              </div>
            </div>

            <ImageSlot
              image={howIWork.featured.image}
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>
        </article>
      </Reveal>

      {/* The rest of the set */}
      <div className="mt-5 grid gap-5 sm:mt-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {howIWork.cases.map((item) => (
          <Reveal key={item.name}>
            <article className="flex h-full flex-col rounded-card bg-white px-6 py-10 sm:px-8 sm:py-10">
              <h3 className="text-subtitle">{item.name}</h3>
              <p className="mt-2 text-body text-muted">{item.label}</p>

              <ImageSlot
                image={item.image}
                className="mt-8"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
              />

              <div className="mt-8">
                <PillButton href={item.href}>{item.cta}</PillButton>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
