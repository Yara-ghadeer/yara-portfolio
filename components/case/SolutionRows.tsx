import ImageSlot from "./ImageSlot";
import ZoomableImage from "./ZoomableImage";
import StaggerReveal from "./StaggerReveal";
import Highlight from "./Highlight";
import type { SolutionBlock } from "@/content/cases";

/** The grey 4:3 card. Used as the lightbox trigger, or as a plain box when a
 *  block is still on the placeholder slot. */
const CARD =
  "flex aspect-[4/3] w-full flex-col rounded-[12px] bg-[#F4F4F6] p-4 text-left sm:p-5";

/** The screen's area inside the card, above the hint. */
const IMAGE_AREA =
  "flex min-h-0 flex-1 items-center justify-center [&_img]:h-auto [&_img]:max-h-full [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-[12px] [&_img]:object-contain";

/** Arrows-out, drawn to match the 13px label beside it. */
function ExpandIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </svg>
  );
}

/**
 * Numbered text/screen rows that alternate sides from lg up. Below lg the text
 * always comes first, which is the natural DOM order — only the desktop columns
 * are reordered, so nothing needs duplicating for mobile.
 *
 * Screens sit on their own light backdrop rather than a card: no border, no
 * shadow, just a tinted rounded panel so a pale UI still reads as an object.
 * Every panel is a fixed 4:3 box, so the five rows line up whatever shape the
 * source export happens to be; the screen inside is capped on both axes, which
 * centres it and scales it down rather than stretching the panel.
 */
export default function SolutionRows({ blocks }: { blocks: SolutionBlock[] }) {
  return (
    <StaggerReveal className="flex flex-col gap-20 sm:gap-28">
      {blocks.map((block, i) => {
        const imageFirst = i % 2 === 1;
        // Nothing to expand while a block is still on the placeholder slot.
        const expandable = block.images.some((image) => image.src);

        return (
          <div
            key={block.title}
            // items-center only once the two columns sit side by side; stacked
            // on mobile there is nothing to centre against.
            className="grid items-start gap-8 lg:grid-cols-2 lg:items-center lg:gap-14"
          >
            <div className={imageFirst ? "lg:order-2" : undefined}>
              <span className="text-eyebrow uppercase text-subtle">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-subtitle">{block.title}</h3>
              <p className="mt-4 text-bodysm">{block.body}</p>
              {block.highlight ? <Highlight text={block.highlight} /> : null}
            </div>

            <div className={imageFirst ? "lg:order-1" : undefined}>
              {/*
                The whole card is the trigger, so the grey padding and the hint
                below the screen open the overlay too — not just the picture.

                The `[&_img]` rules cap the screen on both axes instead of
                letting it fill the width, so the element box hugs the artwork
                — which is what makes the radius sit on the screen itself
                rather than on empty letterboxed space.
              */}
              {expandable ? (
                <ZoomableImage
                  image={{ ...block.images[0], src: block.images[0].src! }}
                  sizes="(max-width: 1024px) 100vw, 360px"
                  overlayClassName="bg-ink/80"
                  className={CARD}
                  imageWrapperClassName={IMAGE_AREA}
                  after={
                    // The trigger already announces "open full size" to screen
                    // readers, so this is decoration for sighted users.
                    <span
                      aria-hidden="true"
                      className="mt-2 flex items-center justify-end gap-1.5 text-[13px] leading-none text-subtle"
                    >
                      <ExpandIcon />
                      Click to expand
                    </span>
                  }
                />
              ) : (
                <div className={CARD}>
                  <div className={IMAGE_AREA}>
                    {block.images.map((image) => (
                      <ImageSlot
                        key={image.alt}
                        image={image}
                        sizes="(max-width: 1024px) 100vw, 360px"
                        className="flex h-full w-full items-center justify-center"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </StaggerReveal>
  );
}
