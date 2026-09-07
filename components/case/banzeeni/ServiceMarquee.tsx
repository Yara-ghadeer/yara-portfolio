import Image from "next/image";
import type { ServiceItem } from "@/content/cases";
import { SCREEN_IMG, SCREEN_TILE, SCREEN_TILE_BG } from "../ScreenTile";

/**
 * The seven service screens as a self-scrolling band, built the same way as
 * the hero marquee: the track is rendered twice and translated by half its
 * width, so the loop is seamless. It runs the opposite way to the hero and
 * slower (see `.marquee-reverse` in globals.css), pauses on hover, and under
 * prefers-reduced-motion stops and becomes a plain horizontal scroller.
 *
 * Each screen sits whole on a grey tile whose height comes from the screen,
 * with the service name under the tile. No lightbox here — the band is a
 * strip to read past, not a gallery to open.
 *
 * Bleeds to the edges of the section card that holds it, not the viewport:
 * the card's horizontal padding is cancelled with matching negative margins.
 */
export default function ServiceMarquee({ items }: { items: ServiceItem[] }) {
  // The inter-copy gap lives inside each copy as trailing padding, so the
  // track is exactly two copies wide and the -50% keyframe lands on the first
  // tile of the second copy. The band runs in reverse, so it starts at that
  // keyframe: Fuel delivery sits at the left edge on load, the others follow.
  const track = (duplicate: boolean) => (
    <ul
      className="flex shrink-0 items-start gap-6 pr-6"
      aria-hidden={duplicate || undefined}
    >
      {items.map((item) => (
        <li
          key={`${duplicate ? "copy" : "orig"}-${item.name}`}
          className="shrink-0"
        >
          <div className={`${SCREEN_TILE} ${SCREEN_TILE_BG}`}>
            {item.image.src ? (
              <Image
                src={item.image.src}
                alt={duplicate ? "" : item.image.alt}
                aria-hidden={duplicate || undefined}
                width={item.image.width}
                height={item.image.height}
                sizes="(max-width: 640px) 170px, 210px"
                // 85% of the hero marquee's 420 / 560.
                className={`h-[357px] w-auto object-contain sm:h-[476px] ${SCREEN_IMG}`}
              />
            ) : null}
          </div>
          <h3 className="mt-3 text-center text-micro font-medium text-ink">{item.name}</h3>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee relative -mx-6 sm:-mx-12">
      <div className="marquee-viewport">
        <div className="marquee-track marquee-reverse flex w-max">
          {track(false)}
          {track(true)}
        </div>
      </div>
    </div>
  );
}
