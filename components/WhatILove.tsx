import Reveal from "./Reveal";
import { whatILove } from "@/content/site";

export default function WhatILove() {
  return (
    <section className="mx-auto max-w-shell px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
        {/* Left: stays put while the black cards scroll past it. */}
        <div className="lg:sticky lg:top-16">
          <Reveal>
            <div className="rounded-card bg-white px-8 py-12 sm:px-12 sm:py-16">
              <p className="text-title text-muted">
                {whatILove.statement.map((part, i) => (
                  <span key={i} className={part.emphasis ? "text-ink" : undefined}>
                    {part.text}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right: the stack that does the scrolling. */}
        <div className="flex flex-col gap-5 lg:gap-6">
          {whatILove.cards.map((card) => (
            <Reveal key={card.title}>
              <article className="rounded-card bg-card px-8 py-12 text-oncard sm:px-12 sm:py-14 lg:min-h-[460px] lg:py-16">
                <h3 className="text-title">{card.title}</h3>
                <p className="mt-7 max-w-md text-body sm:mt-9">{card.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
