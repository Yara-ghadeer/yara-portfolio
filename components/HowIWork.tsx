import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { howIWork } from "@/content/site";

/** Grey block standing in for a device mockup until the real images arrive. */
function MockupPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`rounded-[24px] bg-[#EDEDEF] ${className}`} />
  );
}

export default function HowIWork() {
  return (
    <section id="work" className="mx-auto max-w-shell px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal>
        <h2 className="text-display">{howIWork.heading}</h2>
        <p className="mt-3 text-body sm:mt-4">{howIWork.subtext}</p>
      </Reveal>

      {/* Featured case */}
      <Reveal delay={80}>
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

            <MockupPlaceholder className="aspect-[4/3] w-full lg:aspect-[5/4]" />
          </div>
        </article>
      </Reveal>

      {/* Two smaller cases */}
      <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">
        {howIWork.cases.map((item, i) => (
          <Reveal key={item.name} delay={i * 80}>
            <article className="flex h-full flex-col rounded-card bg-white px-6 py-10 sm:px-10 sm:py-12">
              <h3 className="text-subtitle">{item.name}</h3>
              <p className="mt-2 text-body text-muted">{item.label}</p>

              <MockupPlaceholder className="mt-8 aspect-[16/10] w-full" />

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
