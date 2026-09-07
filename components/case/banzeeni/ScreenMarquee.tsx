import Image from "next/image";
import type { CaseImage } from "@/content/cases";

/**
 * Full-bleed band of app screens that scrolls itself.
 *
 * The track is rendered twice and translated by -50%, so the second copy sits
 * exactly where the first started when the loop restarts — no visible seam.
 * The animation is pure CSS (see `.marquee-track` in globals.css): it pauses on
 * hover, and under prefers-reduced-motion it stops and the band becomes a
 * normal horizontal scroller instead.
 *
 * No background of its own — the band inherits the page colour, so it reads as
 * a strip of screens rather than a panel. Screens sit whole, rounded on all
 * four corners, with room beneath before the next section starts.
 *
 * Height is fixed with `width: auto` and object-contain, so a screen exported
 * at a different aspect ratio sits narrower or wider rather than stretching.
 *
 * The band bleeds to the edges of the hero card that holds it, not the
 * viewport: the card's horizontal padding is cancelled with matching negative
 * margins and the card clips the overflow to its own radius.
 */
export default function ScreenMarquee({ screens }: { screens: CaseImage[] }) {
  const track = (duplicate: boolean) => (
    <ul
      className="flex shrink-0 items-center gap-6"
      aria-hidden={duplicate || undefined}
    >
      {screens.map((screen) => (
        // Each screen sits on its own grey tile, centred, at 90% of the
        // tile's height: 420/467 and 560/622.
        <li
          key={`${duplicate ? "copy" : "orig"}-${screen.src}`}
          className="flex h-[467px] shrink-0 items-center justify-center rounded-[20px] bg-canvas px-6 sm:h-[622px] sm:px-8"
        >
          <Image
            src={screen.src ?? ""}
            alt={duplicate ? "" : screen.alt}
            width={screen.width}
            height={screen.height}
            sizes="(max-width: 640px) 200px, 260px"
            className="h-[420px] w-auto rounded-[20px] border border-line object-contain sm:h-[560px]"
          />
        </li>
      ))}
    </ul>
  );

  return (
    // Negative margins cancel the hero card's px-6 / sm:px-12, so the row of
    // tiles runs edge to edge inside the card; the card's overflow-hidden clips
    // it to the radius. No band behind them — the card stays white.
    <div className="marquee relative -mx-6 sm:-mx-12">
      <div className="marquee-viewport">
        <div className="marquee-track flex w-max gap-6">
          {track(false)}
          {track(true)}
        </div>
      </div>
    </div>
  );
}
