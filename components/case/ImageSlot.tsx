import Image from "next/image";
import type { CaseImage } from "@/content/cases";

type Props = {
  image: CaseImage;
  /** Hero images are above the fold and load eagerly; everything else is lazy. */
  priority?: boolean;
  className?: string;
  /** Rendered width hint for next/image's srcset. */
  sizes?: string;
};

/**
 * A project mockup, or a labelled grey block until one exists.
 *
 * The mockups are transparent PNGs of device compositions, so a real image is
 * rendered at its own aspect ratio with no background — cropping it to a fixed
 * box would cut the phone off the edge. Width and height are always passed so
 * the space is reserved before the image loads.
 */
export default function ImageSlot({
  image,
  priority = false,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: Props) {
  if (!image.src) {
    return (
      <div
        className={`flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[24px] bg-[#EDEDEF] ${className}`}
        role="img"
        aria-label={`${image.alt} — image not added yet`}
      >
        <span className="text-micro text-subtle">Screen — to be added</span>
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`h-auto w-full ${className}`}
    />
  );
}
