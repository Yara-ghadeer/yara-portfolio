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
  /** Encoder quality, 1-100. Only worth raising for artwork with fine UI text. */
  quality?: number;
  /** Backdrop tint for the zoom overlay. */
  overlayClassName?: string;
  /** Serve the file untouched. For exports whose own detail beats a re-encode. */
  unoptimized?: boolean;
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
  quality,
  overlayClassName,
  unoptimized = false,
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
        quality={quality}
        overlayClassName={overlayClassName}
        unoptimized={unoptimized}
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
      quality={quality}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      // The optimiser rejects SVG unless dangerouslyAllowSVG is set, and a
      // vector needs no optimising — serve placeholders as-is.
      unoptimized={unoptimized || image.src.endsWith(".svg")}
      className={`h-auto w-full ${image.framed ? "" : "rounded-screen"} ${className}`}
    />
  );
}
