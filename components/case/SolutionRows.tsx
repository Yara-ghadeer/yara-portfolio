import ImageSlot from "./ImageSlot";
import ImageCard, { CARD, IMAGE_AREA } from "./ImageCard";
import StaggerReveal from "./StaggerReveal";
import Highlight from "./Highlight";
import type { SolutionBlock } from "@/content/cases";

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
              {block.highlight ? (
                <Highlight text={block.highlight} fill={block.highlightFill} />
              ) : null}
            </div>

            <div className={imageFirst ? "lg:order-1" : undefined}>
              {/* The whole card is the trigger — see ImageCard. */}
              {expandable ? (
                <ImageCard
                  image={{ ...block.images[0], src: block.images[0].src! }}
                  sizes="(max-width: 1024px) 100vw, 360px"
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
