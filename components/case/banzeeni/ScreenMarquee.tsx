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
 * Breaking out of the page container needs the viewport-width trick, since the
 * hero sits inside a max-width shell.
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
          <Image
            src={screen.src ?? ""}
            alt={duplicate ? "" : screen.alt}
            width={screen.width}
            height={screen.height}
            sizes="(max-width: 640px) 200px, 260px"
            className="h-[420px] w-auto rounded-[24px] object-contain sm:h-[560px]"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee relative ml-[calc(50%-50vw)] mr-[calc(50%-50vw)] w-screen pb-24 pt-12">
      <div className="marquee-viewport">
        <div className="marquee-track flex w-max gap-6">
          {track(false)}
          {track(true)}
        </div>
      </div>
    </div>
  );
}
