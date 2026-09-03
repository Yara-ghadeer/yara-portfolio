"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FlowStep } from "@/content/cases";

const ACCENT = "text-[color:var(--bz-teal)]";

/**
 * The sticky phone is a 390/844 box in a 300px column, so it stands 649px tall.
 * The stacked screens below lg are given that height outright rather than a
 * max-height: capping the height of a width-driven image squashes it, since the
 * width has already resolved. Height first, width from the ratio — the same way
 * the marquee sizes its screens.
 *
 * self-start matters: the step is a column flex container, so a stretched item
 * takes the full column width on the cross axis and `w-auto` never gets a say.
 */
const SCREEN =
  "h-[649px] w-auto max-w-full self-start rounded-[24px] border border-line object-contain";

/**
 * Grid placement per step, written out in full so Tailwind can see the class
 * names — steps 01–03 down the left column, 04–06 down the right.
 */
const PLACEMENT = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-4",
  "lg:col-start-3 lg:row-start-5",
  "lg:col-start-3 lg:row-start-6",
];

/**
 * Six steps read past one sticky phone.
 *
 * Desktop is a six-row grid, each row 100vh, so the wrapper is 600vh and every
 * step owns a screenful of scroll. The phone spans all six rows in the centre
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
      <h3 className="text-subtitle">{heading}</h3>

      <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[1fr_minmax(0,300px)_1fr] lg:grid-rows-6 lg:gap-x-12">
        {/* Centre column: one phone, stuck, crossfading between the six screens. */}
        <div className="hidden lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:block">
          <div className="sticky top-24">
            <div className="scrolly-phone relative aspect-[390/844] w-full">
              {steps.map((step, i) =>
                step.image.src ? (
                  <Image
                    key={step.title}
                    src={step.image.src}
                    alt={i === active ? step.image.alt : ""}
                    aria-hidden={i === active ? undefined : true}
                    fill
                    sizes="300px"
                    className="rounded-[24px] border border-line object-contain"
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
                className={`flex flex-col justify-center lg:h-screen ${PLACEMENT[i]}`}
              >
                <div
                  className={`rounded-[24px] px-6 py-5 transition-shadow duration-300 ${
                    isActive ? "bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]" : ""
                  }`}
                >
                  <span className={`text-eyebrow uppercase ${ACCENT}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4
                    className={`mt-3 text-name font-bold ${isActive ? "" : "lg:text-subtle"}`}
                  >
                    {step.title}
                  </h4>
                  <p
                    className={`mt-3 text-bodysm ${isActive ? "" : "lg:text-subtle"}`}
                  >
                    {step.body}
                  </p>
                </div>

                {/* Each step carries its own screen below lg. */}
                {step.image.src ? (
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    width={step.image.width}
                    height={step.image.height}
                    sizes="300px"
                    className={`mt-5 ${SCREEN} lg:hidden`}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
