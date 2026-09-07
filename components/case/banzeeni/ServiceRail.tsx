"use client";

import { useEffect, useRef, useState } from "react";
import ZoomableImage from "../ZoomableImage";
import ImageSlot from "../ImageSlot";
import { ExpandIcon } from "../ImageCard";
import type { ServiceItem } from "@/content/cases";

/**
 * The seven service screens.
 *
 * From lg up: a left-aligned grid, four then three. Below lg: a horizontal rail
 * sized so two services sit fully in view with a clear slice of a third, the
 * native scrollbar hidden, and a gradient fade on the right edge — plus one on
 * the left once the rail has been scrolled, so both directions read as "more".
 *
 * Each screen sits centred on a grey tile at 90% of the tile's height, and the
 * whole tile is the lightbox trigger, with the same expand hint as the shared
 * image card.
 */
export default function ServiceRail({ items }: { items: ServiceItem[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      setScrolled(el.scrollLeft > 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const fade =
    "pointer-events-none absolute inset-y-0 w-12 transition-opacity duration-200 lg:hidden";

  return (
    <div className="relative">
      <ul
        ref={rail}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0"
      >
        {items.map((item) => (
          <li key={item.name} className="w-[38%] shrink-0 snap-start lg:w-auto">
            {item.image.src ? (
              <ZoomableImage
                image={{ ...item.image, src: item.image.src }}
                sizes="(max-width: 1024px) 40vw, 200px"
                overlayClassName="bg-ink/80"
                // The tile is the trigger. The screen is capped on both axes
                // inside the aspect box and centred by its auto margins.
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
            ) : (
              <div className="rounded-[20px] bg-canvas p-3">
                <ImageSlot image={item.image} sizes="200px" />
              </div>
            )}
            <h3 className="mt-4 text-name font-bold">{item.name}</h3>
            <p className="mt-1 text-micro text-subtle">{item.line}</p>
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className={`${fade} right-0 bg-gradient-to-l from-white to-transparent ${atEnd ? "opacity-0" : "opacity-100"}`}
      />
      <div
        aria-hidden="true"
        className={`${fade} left-0 bg-gradient-to-r from-white to-transparent ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
