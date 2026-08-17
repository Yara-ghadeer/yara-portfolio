import Avatar from "./Avatar";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { hero, profile } from "@/content/site";

/**
 * Type sizes come from the reference at 1440px; tracking, weights and the card's
 * vertical padding follow HERO_UPDATE.md v2.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-heroShell px-5 pt-9 sm:px-8 sm:pt-[37px]"
    >
      <Reveal>
        {/*
          The avatar is taller than the name's line box, so the row carries slack
          underneath it. The negative margin pulls the tagline back up against the
          name — otherwise it reads as floating. Tuned to a ~7px visual gap.
        */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3.5">
            <Avatar size={57} />
            <span className="text-name">{profile.name}</span>
          </div>
          {/* Two values because the name is clamped small until ~1080px, which
              leaves more avatar slack to absorb on narrow screens. */}
          <p className="-mt-[9px] text-tagline text-subtle lg:-mt-[5px]">
            {profile.title}
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 rounded-hero bg-white px-5 py-14 text-center sm:mt-[31px] sm:px-10 sm:py-[100px]">
          <h1 className="mx-auto text-display">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          {/*
            Two lines at 1440px, per section 4. The measure is set just above the
            width where this copy breaks to three — see the README for how to
            re-derive it if the subtext changes.
          */}
          <p className="mx-auto mt-5 max-w-[820px] text-body sm:mt-10">
            {hero.subtext}
          </p>

          <div className="mt-8 sm:mt-12">
            <PillButton href={hero.cta.href} external={hero.cta.external}>
              {hero.cta.label}
            </PillButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
