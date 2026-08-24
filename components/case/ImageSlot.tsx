import Image from "next/image";
import type { CaseImage } from "@/content/cases";
import ZoomableImage from "./ZoomableImage";

type Props = {
  image: CaseImage;
  /** Hero images are above the fold and load eagerly; everything else is lazy. */
  priority?: boolean;
  /** Case study images open full screen on click. Card thumbnails don't. */
  zoomable?: boolean;
  className?: string;
  /** Rendered width hint for next/image's srcset. */
  sizes?: string;
};

/**
 * A project image, or a labelled grey block until one exists.
 *
 * Real images render at their own aspect ratio with no background — the mockups
 * are transparent PNGs and cropping them to a fixed box cuts screens off the
 * edge. Width and height are always passed so space is reserved before load.
 */
export default function ImageSlot({
  image,
  priority = false,
  zoomable = false,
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

  if (zoomable) {
    return (
      <ZoomableImage
        image={{ ...image, src: image.src }}
        priority={priority}
        className={className}
        sizes={sizes}
      />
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
      className={`h-auto w-full ${image.framed ? "" : "rounded-[24px]"} ${className}`}
    />
  );
}
