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
 * Renders the real screen once `src` is set, and a labelled grey block until
 * then. Both keep a 16:10 box so swapping an image in never shifts the layout.
 */
export default function ImageSlot({
  image,
  priority = false,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: Props) {
  const box = `relative aspect-[16/10] w-full overflow-hidden rounded-[24px] ${className}`;

  if (!image.src) {
    return (
      <div
        className={`${box} flex items-center justify-center bg-[#EDEDEF]`}
        role="img"
        aria-label={`${image.alt} — image not added yet`}
      >
        <span className="text-micro text-subtle">Screen — to be added</span>
      </div>
    );
  }

  return (
    <div className={box}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
    </div>
  );
}
