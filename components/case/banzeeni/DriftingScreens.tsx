import type { CaseImage } from "@/content/cases";

/**
 * Three home screens fanned like a hand, each drifting up at its own rate as
 * the section passes through the viewport.
 *
 * The motion is a CSS scroll-driven animation (`animation-timeline: view()`),
 * declared in globals.css behind an @supports block — browsers without it get
 * the same static fan and no movement. No JS, no scroll listener.
 *
 * Below lg the fan unstacks into a plain horizontal scroll row.
 */
const DRIFT = ["drift-1", "drift-2", "drift-3"];

/** Screen width, and the step between screens across and down. */
const WIDTH = 280;
const STEP_X = 160;
const STEP_Y = 40;

export default function DriftingScreens({ images }: { images: CaseImage[] }) {
  // The tallest screen sets the box: its own height plus the deepest offset.
  const first = images[0];
  const screenHeight = first
    ? Math.round((WIDTH * first.height) / first.width)
    : 0;
  const boxHeight = screenHeight + STEP_Y * Math.max(images.length - 1, 0);
  const boxWidth = WIDTH + STEP_X * Math.max(images.length - 1, 0);

  return (
    <>
      {/* Mobile: a scroll row, no overlap, no motion. */}
      <ul className="flex gap-5 overflow-x-auto pb-2 lg:hidden">
        {images.map((image) => (
          <li key={image.alt} className="w-[180px] shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src ?? ""}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="w-full rounded-[24px] border border-line"
            />
          </li>
        ))}
      </ul>

      {/* Desktop: overlapping fan, each screen lower than the last, last on top. */}
      <div
        className="relative hidden lg:block"
        style={{ height: boxHeight, width: boxWidth }}
      >
        {images.map((image, i) => (
          <div
            key={image.alt}
            className={`absolute ${DRIFT[i]}`}
            style={{
              left: i * STEP_X,
              top: i * STEP_Y,
              width: WIDTH,
              zIndex: i + 1,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src ?? ""}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-auto w-full rounded-[24px] border border-line"
            />
          </div>
        ))}
      </div>
    </>
  );
}
