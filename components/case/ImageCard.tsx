import ZoomableImage from "./ZoomableImage";
import type { CaseImage } from "@/content/cases";

/** The grey 4:3 card. Used as the lightbox trigger, or as a plain box when a
 *  block is still on the placeholder slot. */
export const CARD =
  "flex aspect-[4/3] w-full flex-col rounded-[12px] bg-[#F4F4F6] p-4 text-left sm:p-5";

/** The wide card: same grey box, height set by the artwork. */
export const CARD_WIDE =
  "flex w-full flex-col rounded-[12px] bg-[#F4F4F6] p-4 text-left sm:p-5";

/** A landscape board at 90% of the card's outer width, centred. The wrapper
 *  is the padded inner box, so 90% of the card is 90% of this plus 1.8× the
 *  padding on each breakpoint (p-4 below sm, p-5 from sm). */
export const IMAGE_AREA_WIDE =
  "flex justify-center [&_img]:h-auto [&_img]:w-[calc(90%+1.8rem)] [&_img]:rounded-[12px] sm:[&_img]:w-[calc(90%+2.25rem)]";

/** The screen's area inside the card, above the hint. */
export const IMAGE_AREA =
  "flex min-h-0 flex-1 items-center justify-center [&_img]:h-auto [&_img]:max-h-[95%] [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-screen [&_img]:object-contain";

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
 * The "Click to expand" hint at the foot of a card. Always shown below lg;
 * from lg up it appears only while the trigger is hovered or focused, and it
 * keeps its row either way so nothing shifts.
 */
export function ExpandHint({
  overlay = false,
  className = "",
}: { overlay?: boolean; className?: string } = {}) {
  // `overlay`: from lg the hint floats in the tile's bottom-right corner on a
  // white pill instead of taking a row, so a screen tile's height is just the
  // screen plus its padding. Below lg it is a row under the screen as usual.
  const placement = overlay
    ? "lg:pointer-events-none lg:absolute lg:bottom-5 lg:right-5 lg:mt-0 lg:rounded-full lg:bg-ink/85 lg:px-2.5 lg:py-1.5 lg:text-white"
    : "";
  return (
    <span
      aria-hidden="true"
      className={`mt-1 flex items-center justify-end gap-1.5 text-[13px] leading-none text-subtle lg:opacity-0 lg:transition-opacity lg:duration-200 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 ${placement} ${className}`}
    >
      <ExpandIcon />
      Click to expand
    </span>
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
  variant = "screen",
}: {
  image: CaseImage & { src: string };
  sizes: string;
  /** `screen` is the 4:3 box; `wide` follows the image's own aspect, with the
   *  artwork at 90% of the card's width — for landscape boards. */
  variant?: "screen" | "wide";
}) {
  const wide = variant === "wide";
  return (
    <ZoomableImage
      image={image}
      sizes={sizes}
      unoptimized={image.src.endsWith(".svg")}
      overlayClassName="bg-ink/80"
      className={wide ? CARD_WIDE : CARD}
      imageWrapperClassName={wide ? IMAGE_AREA_WIDE : IMAGE_AREA}
      after={<ExpandHint />}
    />
  );
}
