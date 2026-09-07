import ZoomableImage from "./ZoomableImage";
import ImageSlot from "./ImageSlot";
import { ExpandHint } from "./ImageCard";
import type { CaseImage } from "@/content/cases";

/**
 * The one screen-tile treatment: 20px corners and 12px padding on all four
 * sides. Every phone screen on a tile — hero marquee, fuel flow, services
 * band, role columns, checklist, language screens — uses these, so the inset
 * is the same everywhere and nothing can drift per section.
 */
export const SCREEN_TILE = "rounded-[20px] p-3";
/** Default tile fill; a section may pass another grey. */
export const SCREEN_TILE_BG = "bg-canvas";
/** The screen itself: the shared 16px `screen` radius and its 1px divider. */
export const SCREEN_IMG = "rounded-screen border border-line";

/**
 * One phone screen on a grey tile. The screen fills the tile's inner width
 * and keeps its own aspect, so the tile's height is the screen plus the
 * padding — no empty band above or below. The whole tile opens the lightbox.
 * Shared by the role columns, the checklist card and the language screens so
 * they read as one family.
 */
export default function ScreenTile({
  image,
  sizes,
  bgClassName = SCREEN_TILE_BG,
}: {
  image: CaseImage;
  sizes: string;
  /** Tile fill. Defaults to the canvas grey. */
  bgClassName?: string;
}) {
  if (!image.src) {
    return (
      <div className={`${SCREEN_TILE} ${bgClassName}`}>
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
      className={`relative flex w-full flex-col text-left ${SCREEN_TILE} ${bgClassName}`}
      imageWrapperClassName="block w-full [&_img]:h-auto [&_img]:w-full [&_img]:rounded-screen [&_img]:border [&_img]:border-line"
      after={<ExpandHint overlay />}
    />
  );
}
