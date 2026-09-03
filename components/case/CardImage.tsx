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
  fit = "contain",
  className = "",
}: {
  image: CaseImage;
  sizes: string;
  /** "cover" fills the slot and crops from the bottom; "contain" insets it. */
  fit?: "contain" | "cover";
  className?: string;
}) {
  // self-start: a stretched grid item would take the row's height and then
  // derive its width from the ratio, overflowing its column.
  const box = "aspect-[4/3] w-full self-start overflow-hidden rounded-[12px]";

  if (fit === "cover") {
    return (
      // No padding and no inner radius — the artwork is the card's surface, so
      // the slot's own rounded corners are the only ones. Anchored to the top,
      // so a tall composite loses its foot rather than its header.
      <div
        className={`${box} [&_img]:h-full [&_img]:w-full [&_img]:rounded-none [&_img]:object-cover [&_img]:object-top ${className}`}
      >
        <ImageSlot image={image} sizes={sizes} className="h-full w-full" />
      </div>
    );
  }

  return (
    <div
      className={`${box} flex items-center justify-center bg-canvas p-4 sm:p-5 [&_img]:h-auto [&_img]:max-h-full [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-[8px] ${className}`}
    >
      <ImageSlot
        image={image}
        sizes={sizes}
        className="flex h-full w-full items-center justify-center"
      />
    </div>
  );
}
