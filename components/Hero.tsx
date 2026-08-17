import Avatar from "./Avatar";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { hero, profile } from "@/content/site";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-shell px-5 pt-12 sm:px-8 sm:pt-16">
      <Reveal>
        <div className="flex items-center justify-center gap-3">
          <Avatar size={48} />
          <span className="text-[22px] font-normal tracking-tight sm:text-[26px]">
            {profile.name}
          </span>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 rounded-hero bg-white px-5 py-14 text-center sm:mt-10 sm:px-16 sm:py-20 lg:py-24">
          {/* Fluid size keeps each line unbroken from 320px up to the 1180px shell. */}
          <h1 className="mx-auto max-w-4xl text-[clamp(1.4rem,7vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-[16px] leading-[1.6] text-ink/75 sm:mt-8 sm:text-[19px] sm:leading-[1.55]">
            {hero.subtext}
          </p>

          <div className="mt-9 sm:mt-11">
            <PillButton href={hero.cta.href} external={hero.cta.external}>
              {hero.cta.label}
            </PillButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
