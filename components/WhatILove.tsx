import CardStack from "./CardStack";
import Reveal from "./Reveal";
import { whatILove } from "@/content/site";

export default function WhatILove() {
  return (
    <section className="mx-auto max-w-shell px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
        {/* Left: stays put while the black cards stack over each other. */}
        <div className="lg:sticky lg:top-16">
          <Reveal>
            <div className="rounded-[40px] bg-white px-8 py-12 sm:px-12 sm:py-16">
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

        <CardStack cards={whatILove.cards} />
      </div>
    </section>
  );
}
