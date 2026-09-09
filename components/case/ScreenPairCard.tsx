import ZoomableImage from "./ZoomableImage";
import { CARD_WIDE, ExpandHint } from "./ImageCard";
import type { CaseImage } from "@/content/cases";

/** A screen slot. Without a `src` it renders as an empty phone-shaped outline
 *  at the same width, so the row keeps its columns until the export lands. */
type Slot = CaseImage;

const GAP = "gap-5 sm:gap-6";
/** The screen itself: full column width, shared radius and 1px line. */
const SCREEN =
  "block w-full [&_img]:h-auto [&_img]:w-full [&_img]:rounded-screen [&_img]:border [&_img]:border-line";
const LABELS = "text-center text-micro text-ink";

/** The row's grid. Shared by the screens inside the card and the labels under
 *  it, so each label's column is centred on its screen. A pair is capped at
 *  600px; three and four use the card's full inner width, so the columns (and
 *  with them the gap) scale with the tile. */
const ROW: Record<2 | 3 | 4, string> = {
  2: `mx-auto grid w-full max-w-[600px] grid-cols-2 ${GAP}`,
  3: `mx-auto grid w-full grid-cols-3 ${GAP}`,
  4: `mx-auto grid w-full grid-cols-4 ${GAP}`,
};

function Screen({ image, sizes }: { image: Slot; sizes: string }) {
  if (!image.src) {
    return (
      <div
        aria-hidden="true"
        data-slot="true"
        className="w-full rounded-screen border border-line"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      />
    );
  }
  return (
    <ZoomableImage
      image={{ ...image, src: image.src }}
      sizes={sizes}
      overlayClassName="bg-ink/80"
      className="block w-full"
      imageWrapperClassName={SCREEN}
    />
  );
}

function Labels({
  labels,
  className,
}: {
  labels: string[];
  className: string;
}) {
  return (
    <div className={className}>
      {labels.map((label) => (
        <p key={label}>{label}</p>
      ))}
    </div>
  );
}

/**
 * Two to four phone screens side by side on one grey tile — the wide Solution
 * card, same fill, radius and width as the boards around it. The screens share
 * one width, so they sit at the same scale, and the grid aligns their bottoms.
 * Each screen is its own lightbox trigger; the hint at the foot reveals on
 * hover or focus anywhere in the tile, like the single-board card.
 *
 * Four screens wrap to two rows of two between `sm` and `lg`, where a single
 * row would put each screen under 150px. In that band the labels sit under
 * their own row inside the tile, since a label row below the card could only
 * caption the bottom row. Below `sm` and from `lg` up the four sit in one row
 * with the labels beneath the card, like the pair and the trio.
 */
export default function ScreenPairCard({
  images,
  labels,
}: {
  images: Slot[];
  /** One label per screen, centred under it. */
  labels?: string[];
}) {
  const count = Math.min(Math.max(images.length, 2), 4) as 2 | 3 | 4;
  const row = ROW[count];
  const sizes =
    count === 4
      ? "(max-width: 640px) 22vw, (max-width: 1024px) 45vw, 190px"
      : count === 3
        ? "(max-width: 640px) 30vw, 270px"
        : "(max-width: 640px) 45vw, 290px";
  const wraps = count === 4;
  // The one-row layout hides in the wrap band; the two-row layout shows only there.
  const oneRow = wraps ? "sm:hidden lg:grid" : "";
  const outsideLabels = wraps ? "sm:hidden lg:block" : "";

  return (
    <div>
      <div className={`group ${CARD_WIDE}`}>
        <div className={`${row} items-end ${oneRow}`}>
          {images.map((image, i) => (
            <Screen
              key={image.src ?? `slot-${i}`}
              image={image}
              sizes={sizes}
            />
          ))}
        </div>
        {wraps ? (
          <div className={`hidden ${GAP} sm:grid lg:hidden`}>
            {[0, 2].map((start) => (
              <div key={start}>
                <div className={`grid grid-cols-2 items-end ${GAP}`}>
                  {images.slice(start, start + 2).map((image, i) => (
                    <Screen
                      key={image.src ?? `slot-${start + i}`}
                      image={image}
                      sizes={sizes}
                    />
                  ))}
                </div>
                {labels?.length ? (
                  <Labels
                    labels={labels.slice(start, start + 2)}
                    className={`mt-3 grid grid-cols-2 ${GAP} ${LABELS}`}
                  />
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
        <ExpandHint className="lg:group-focus-within:opacity-100" />
      </div>
      {labels?.length ? (
        // Same padding as the card and the same column grid, so the label
        // columns match the screen columns edge for edge.
        <div className={`mt-3 px-4 sm:px-5 ${LABELS} ${outsideLabels}`}>
          <Labels labels={labels} className={row} />
        </div>
      ) : null}
    </div>
  );
}
