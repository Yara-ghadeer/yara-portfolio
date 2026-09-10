import PillButton from "./PillButton";
import Reveal from "./Reveal";
import { hero } from "@/content/site";

/**
 * Type sizes come from the reference at 1440px; tracking, weights and the card's
 * vertical padding follow HERO_UPDATE.md v2.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-heroShell px-5 pt-8 sm:px-8 sm:pt-12"
    >
      {/* The avatar and name live in the header now, so the hero opens on the
          headline and the section's own top padding sets the gap. */}
      <Reveal>
        <div className="rounded-hero bg-white px-5 py-14 text-center sm:px-10 sm:py-[100px]">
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

          {/* Button first, then the quieter mailto beside it. Below sm the
              button takes the full width and the text link centres under it. */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:mt-12 sm:flex-row sm:justify-center sm:gap-5">
            <PillButton
              href={hero.cta.href}
              external={hero.cta.external}
              className="w-full sm:w-auto"
            >
              {hero.cta.label}
            </PillButton>
            <a
              href={hero.altCta.href}
              className="text-[17px] text-muted underline-offset-4 hover:underline sm:text-[20px]"
            >
              {hero.altCta.label}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
