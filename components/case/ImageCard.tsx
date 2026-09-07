import ZoomableImage from "./ZoomableImage";
import type { CaseImage } from "@/content/cases";

/** The grey 4:3 card. Used as the lightbox trigger, or as a plain box when a
 *  block is still on the placeholder slot. */
export const CARD =
  "flex aspect-[4/3] w-full flex-col rounded-[12px] bg-[#F4F4F6] p-4 text-left sm:p-5";

/** The screen's area inside the card, above the hint. */
export const IMAGE_AREA =
  "flex min-h-0 flex-1 items-center justify-center [&_img]:h-auto [&_img]:max-h-full [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-[12px] [&_img]:object-contain";

/** Arrows-out, drawn to match the 13px label beside it. */
export function ExpandIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </svg>
  );
}

/**
 * The shared image card: a grey 4:3 box that is itself the lightbox trigger,
 * the screen capped on both axes inside it, and a "Click to expand" hint at
 * the foot. Lifted from the Msool solution rows so other sections show screens
 * the same way.
 *
 * The `[&_img]` rules cap the screen on both axes instead of letting it fill
 * the width, so the element box hugs the artwork — which is what makes the
 * radius sit on the screen itself rather than on empty letterboxed space.
 */
export default function ImageCard({
  image,
  sizes,
}: {
  image: CaseImage & { src: string };
  sizes: string;
}) {
  return (
    <ZoomableImage
      image={image}
      sizes={sizes}
      overlayClassName="bg-ink/80"
      className={CARD}
      imageWrapperClassName={IMAGE_AREA}
      after={
        // The trigger already announces "open full size" to screen readers,
        // so this is decoration for sighted users.
        <span
          aria-hidden="true"
          className="mt-2 flex items-center justify-end gap-1.5 text-[13px] leading-none text-subtle"
        >
          <ExpandIcon />
          Click to expand
        </span>
      }
    />
  );
}
