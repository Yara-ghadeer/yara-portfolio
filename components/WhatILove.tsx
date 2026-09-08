import CardStack from "./CardStack";
import Reveal from "./Reveal";
import { whatILove } from "@/content/site";

export default function WhatILove() {
  return (
    <section className="mx-auto max-w-shell px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
      <Reveal>
        <h2 className="text-display">{whatILove.heading}</h2>
      </Reveal>

      {/* One relative parent holds the white card and the dark stack, so the
          white card's sticky range is the whole section at every breakpoint:
          a plain block below lg (the card is a direct child, so it travels the
          parent's full height) and a two-column grid from lg (the grid area
          spans the row, so the sticky card travels the row). */}
      <div className="relative mt-10 sm:mt-14 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
        <div className="sticky top-20 z-10 lg:top-16">
          <Reveal>
            {/* Compact below lg so the sticky card stays under 160px tall and
                the dark cards have room to stack over it. */}
            <div className="rounded-[40px] bg-white px-6 py-8 lg:px-12 lg:py-16">
              <p className="text-[20px] leading-[1.15] text-muted lg:text-title lg:leading-[1.1]">
                {whatILove.statement.map((part, i) => (
                  <span key={i} className={part.emphasis ? "text-ink" : undefined}>
                    {part.text}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-5 lg:mt-0">
          <CardStack cards={whatILove.cards} />
        </div>
      </div>
    </section>
  );
}
