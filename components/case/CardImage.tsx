import ImageSlot from "./ImageSlot";
import type { CaseImage } from "@/content/cases";

/**
 * The image slot on a case card, in the work index and the homepage grid.
 *
 * A fixed 4:3 box whatever the export's own proportions, so every card is the
 * same height and the "Read case" buttons line up. The screen is capped on both
 * axes inside it, which centres it and scales it down rather than cropping or
 * stretching the card — the same treatment the solution rows use.
 */
export default function CardImage({
  image,
  sizes,
  quality,
  fit = "contain",
  className = "",
}: {
  image: CaseImage;
  sizes: string;
  /** Encoder quality, 1-100. Worth raising for mockups with fine UI text. */
  quality?: number;
  /** "top" fills the width from the top and lets the slot crop the foot;
   *  "contain" insets the whole screen. */
  fit?: "contain" | "top";
  className?: string;
}) {
  // self-start: a stretched grid item would take the row's height and then
  // derive its width from the ratio, overflowing its column.
  const box = "aspect-[4/3] w-full self-start overflow-hidden rounded-[12px]";

  if (fit === "top") {
    return (
      // Padded on three sides, open at the foot: the screen runs full width
      // from the top and the slot's bottom edge crops it. Nothing is scaled to
      // fill, so nothing is cropped left or right, and the export's own
      // transparency lets the grey read around it.
      <div
        className={`${box} bg-canvas px-6 pt-6 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-none ${className}`}
      >
        <ImageSlot
          image={image}
          sizes={sizes}
          quality={quality}
          className="w-full"
        />
      </div>
    );
  }

  return (
    <div
      className={`${box} flex items-center justify-center bg-canvas p-4 sm:p-5 [&_img]:h-auto [&_img]:max-h-full [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-[8px] [&_img]:object-contain ${className}`}
    >
      <ImageSlot
        image={image}
        sizes={sizes}
        quality={quality}
        className="flex h-full w-full items-center justify-center"
      />
    </div>
  );
}
