import ZoomableImage from "./ZoomableImage";
import ImageSlot from "./ImageSlot";
import { ExpandIcon } from "./ImageCard";
import type { CaseImage } from "@/content/cases";

/**
 * One phone screen on a grey tile: the screen sits centred at 90% of the
 * tile's height inside a 4:5 box, keeps its 1px divider border, and the whole
 * tile opens the lightbox. Shared by the services grid, the role columns and
 * the checklist card so they read as one family.
 */
export default function ScreenTile({
  image,
  sizes,
}: {
  image: CaseImage;
  sizes: string;
}) {
  if (!image.src) {
    return (
      <div className="rounded-[20px] bg-canvas p-3">
        <ImageSlot image={image} sizes={sizes} />
      </div>
    );
  }
  return (
    <ZoomableImage
      image={{ ...image, src: image.src }}
      sizes={sizes}
      unoptimized={image.src.endsWith(".svg")}
      overlayClassName="bg-ink/80"
      className="flex w-full flex-col rounded-[20px] bg-canvas p-3 text-left"
      imageWrapperClassName="relative block aspect-[4/5] w-full [&_img]:absolute [&_img]:inset-0 [&_img]:m-auto [&_img]:h-[90%] [&_img]:w-auto [&_img]:rounded-[24px] [&_img]:border [&_img]:border-line [&_img]:object-contain"
      after={
        <span
          aria-hidden="true"
          className="mt-1 flex items-center justify-end gap-1.5 text-[13px] leading-none text-subtle"
        >
          <ExpandIcon />
          Click to expand
        </span>
      }
    />
  );
}
