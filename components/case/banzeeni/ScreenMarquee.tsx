import Image from "next/image";
import type { CaseImage } from "@/content/cases";
import { SCREEN_IMG, SCREEN_TILE, SCREEN_TILE_BG } from "../ScreenTile";

/**
 * Full-bleed band of app screens that scrolls itself.
 *
 * The track is rendered twice and translated by -50%, so the second copy sits
 * exactly where the first started when the loop restarts — no visible seam.
 * The animation is pure CSS (see `.marquee-track` in globals.css): it pauses on
 * hover, and under prefers-reduced-motion it stops and the band becomes a
 * normal horizontal scroller instead.
 *
 * The band has no background of its own; each screen sits on the shared grey
 * screen tile (see ScreenTile), so the inset round the screen matches every
 * other tile on the page.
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
        <li
          key={`${duplicate ? "copy" : "orig"}-${screen.src}`}
          className="shrink-0"
        >
          <div className={`${SCREEN_TILE} ${SCREEN_TILE_BG}`}>
            <Image
              src={screen.src ?? ""}
              alt={duplicate ? "" : screen.alt}
              aria-hidden={duplicate || undefined}
              width={screen.width}
              height={screen.height}
              sizes="(max-width: 640px) 200px, 260px"
              className={`h-[420px] w-auto object-contain sm:h-[560px] ${SCREEN_IMG}`}
            />
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    // Negative margins cancel the hero card's px-6 / sm:px-12, so the row of
    // screens runs edge to edge inside the card; the card's overflow-hidden
    // clips it to the radius. The screens sit straight on the white card.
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
