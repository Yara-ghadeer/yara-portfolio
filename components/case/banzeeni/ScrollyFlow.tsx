"use client";

import Image from "next/image";
import { SCREEN_IMG, SCREEN_TILE, SCREEN_TILE_BG } from "../ScreenTile";
import { useEffect, useRef, useState } from "react";
import type { FlowStep } from "@/content/cases";

const ACCENT = "text-[color:var(--bz-teal)]";

/**
 * Grid placement per step, written out in full so Tailwind can see the class
 * names — odd steps down the left column, even steps down the right, so the
 * copy alternates sides of the phone as the reader scrolls.
 */
const PLACEMENT = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-4",
  "lg:col-start-1 lg:row-start-5",
  "lg:col-start-3 lg:row-start-6",
];

/**
 * Six steps read past one sticky phone.
 *
 * Desktop is a grid of six content-sized rows — five of 100vh and a last of
 * 50vh — so every step owns a screenful of scroll and the section ends soon
 * after the last one. The phone spans all six rows in the centre
 * column and sticks 96px from the top.
 *
 * An IntersectionObserver with a -50%/-50% rootMargin collapses the viewport to
 * a line across its middle; whichever step crosses that line becomes active.
 * No scroll listener, no library.
 *
 * Below lg none of that applies: steps stack and each carries its own phone, so
 * nothing is hidden and nothing depends on scroll position.
 */
export default function ScrollyFlow({
  heading,
  steps,
}: {
  heading: string;
  steps: FlowStep[];
}) {
  const [active, setActive] = useState(0);
  const hosts = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    for (const host of hosts.current) if (host) observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <p className="text-eyebrow uppercase text-subtle">{heading}</p>

      {/* Rows size to their content (no fixed six-row template): the last step
          is half a screen tall, and a 1fr template would have stretched its
          track back to a full screen and left the tail the change was meant
          to remove. */}
      <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[1fr_minmax(0,300px)_1fr] lg:gap-x-12">
        {/* Centre column: one phone, stuck, crossfading between the six screens. */}
        <div className="hidden lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:block">
          <div className="sticky top-28">
            {/*
              The screens are mostly white, so they sit on the shared grey
              screen tile (ScreenTile's SCREEN_TILE): 12px padding on every
              side, the screen filling the inner width at its own ratio, and the
              tile's height following from that. Width drives the size rather
              than both axes being auto — auto sizing uses whichever candidate
              the browser happened to fetch and never scales it up, which left
              the one half-scale export visibly smaller than the rest.

              Opacity stays on the image: the crossfade is a `.scrolly-phone
              img` rule in globals.css.
            */}
            <div className={`scrolly-phone grid w-full ${SCREEN_TILE} ${SCREEN_TILE_BG}`}>
              {/* All the screens share one grid cell, so they stack for the
                  crossfade while the tile's height is the screen plus the
                  padding — no empty band. */}
              {steps.map((step, i) =>
                step.image.src ? (
                  <Image
                    key={step.title}
                    src={step.image.src}
                    alt={i === active ? step.image.alt : ""}
                    aria-hidden={i === active ? undefined : true}
                    width={step.image.width}
                    height={step.image.height}
                    sizes="300px"
                    className={`col-start-1 row-start-1 h-auto w-full ${SCREEN_IMG}`}
                    style={{ opacity: i === active ? 1 : 0 }}
                  />
                ) : null,
              )}
            </div>
          </div>
        </div>

        <ol className="flex flex-col gap-10 lg:contents">
          {steps.map((step, i) => {
            const isActive = i === active;
            return (
              <li
                key={step.title}
                ref={(el) => {
                  hosts.current[i] = el;
                }}
                data-index={i}
                // scroll-mt keeps a step's heading clear of the sticky site
                // header when it is jumped to. The last row is half a screen,
                // so the section ends soon after step 06 rather than leaving a
                // screenful of trailing space.
                className={`flex flex-col justify-center scroll-mt-28 ${
                  i === steps.length - 1 ? "lg:h-[30vh]" : "lg:h-[60vh]"
                } ${PLACEMENT[i]}`}
              >
                {/* Page grey, no shadow. Below lg every step shows on it; from
                    lg only the active step does, the rest sit flat. */}
                <div
                  className={`rounded-[24px] bg-canvas px-6 py-5 ${
                    isActive ? "" : "lg:bg-transparent"
                  }`}
                >
                  <span className={`text-eyebrow uppercase ${ACCENT}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={`mt-3 text-name font-bold ${isActive ? "" : "lg:text-subtle"}`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 text-bodysm ${isActive ? "" : "lg:text-subtle"}`}
                  >
                    {step.body}
                  </p>
                </div>

                {/* Each step carries its own screen below lg. */}
                {step.image.src ? (
                  <div className={`mx-auto mt-5 w-[78%] lg:hidden ${SCREEN_TILE} ${SCREEN_TILE_BG}`}>
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      width={step.image.width}
                      height={step.image.height}
                      sizes="300px"
                      className={`h-auto w-full ${SCREEN_IMG}`}
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
