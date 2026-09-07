"use client";

import { useEffect, useRef, useState } from "react";
import ScreenTile from "../ScreenTile";
import type { ServiceItem } from "@/content/cases";

/**
 * The seven service screens.
 *
 * From lg up: a left-aligned grid, four then three. Below lg: a horizontal rail
 * sized so two services sit fully in view with a clear slice of a third, the
 * native scrollbar hidden, and a gradient fade on the right edge — plus one on
 * the left once the rail has been scrolled, so both directions read as "more".
 *
 * Each screen is a shared ScreenTile, so it matches the role columns.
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
            <ScreenTile
              image={item.image}
              sizes="(max-width: 1024px) 40vw, 200px"
            />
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
