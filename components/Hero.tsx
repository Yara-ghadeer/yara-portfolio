import Avatar from "./Avatar";
import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { hero, profile } from "@/content/site";

/**
 * Type sizes and gaps here are measured off the reference site at a 1440px
 * viewport: headline 60/72 at weight 800, subtext 26/36, both tracking -1px.
 * The vw terms in each clamp are tuned to hit those exact values at 1440.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-heroShell px-5 pt-9 sm:px-8 sm:pt-[37px]"
    >
      <Reveal>
        <div className="flex items-center justify-center gap-3.5">
          <Avatar size={57} />
          <span className="text-body">{profile.name}</span>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 rounded-hero bg-white px-5 pb-12 pt-14 text-center sm:mt-[31px] sm:px-10 sm:pb-[61px] sm:pt-[84px]">
          <h1 className="mx-auto text-display">
            {hero.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          {/*
            Two lines at 1440px, as HERO_UPDATE.md requires. 820px is the exact
            threshold — below it the copy wraps to three — so 860px leaves margin
            for font-rendering differences across browsers. Card inner is 947px.
          */}
          <p className="mx-auto mt-5 max-w-[860px] text-body sm:mt-10">
            {hero.subtext}
          </p>

          <div className="mt-8 sm:mt-14">
            <PillButton href={hero.cta.href} external={hero.cta.external}>
              {hero.cta.label}
            </PillButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
