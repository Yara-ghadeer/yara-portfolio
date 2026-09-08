import ZoomableImage from "./ZoomableImage";
import { CARD_WIDE, ExpandHint } from "./ImageCard";
import type { CaseImage } from "@/content/cases";

type Screen = CaseImage & { src: string };

/** The row's grid and gap. Shared by the screens inside the card and the
 *  labels under it, so each label's column is centred on its screen. A pair
 *  is capped at 600px; three screens use the card's full inner width, so the
 *  columns (and with them the gap) scale with the tile. */
const ROW: Record<2 | 3, string> = {
  2: "mx-auto grid w-full max-w-[600px] grid-cols-2 gap-5 sm:gap-6",
  3: "mx-auto grid w-full grid-cols-3 gap-5 sm:gap-6",
};

/**
 * Two or three phone screens side by side on one grey tile — the wide
 * Solution card, same fill, radius and width as the boards around it. The
 * screens share one width, so they sit at the same scale, and the grid aligns
 * their bottoms. Each screen is its own lightbox trigger; the hint at the foot
 * reveals on hover or focus anywhere in the tile, like the single-board card.
 */
export default function ScreenPairCard({
  images,
  labels,
}: {
  images: [Screen, Screen] | [Screen, Screen, Screen];
  /** One label per screen, centred under it. */
  labels?: string[];
}) {
  const count = images.length;
  const row = ROW[count];
  const sizes =
    count === 3
      ? "(max-width: 640px) 30vw, 270px"
      : "(max-width: 640px) 45vw, 290px";
  return (
    <div>
      <div className={`group ${CARD_WIDE}`}>
        <div className={`${row} items-end`}>
          {images.map((image) => (
            <ZoomableImage
              key={image.src}
              image={image}
              sizes={sizes}
              overlayClassName="bg-ink/80"
              className="block w-full"
              imageWrapperClassName="block w-full [&_img]:h-auto [&_img]:w-full [&_img]:rounded-screen [&_img]:border [&_img]:border-line"
            />
          ))}
        </div>
        <ExpandHint className="lg:group-focus-within:opacity-100" />
      </div>
      {labels?.length ? (
        // Same padding as the card and the same column grid, so the label
        // columns match the screen columns edge for edge.
        <div className="mt-3 px-4 text-center text-micro text-ink sm:px-5">
          <div className={row}>
            {labels.map((label) => (
              <p key={label}>{label}</p>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
