"use client";

import { useEffect, useRef } from "react";

type Card = { title: string; body: string };

/**
 * The right-hand column of "What I Love".
 *
 * On desktop every card is sticky at the same offset, so each one scrolls up and
 * covers the one before it. A scroll listener writes `--covered` (0 → 1) onto each
 * card as the next one overlaps it; globals.css turns that into a grey wash and a
 * text fade, so the receding card reads as being buried rather than animated.
 *
 * Below `lg`, and whenever reduced motion is requested, the cards are a plain
 * vertical stack with no sticky and no fade.
 */
export default function CardStack({ cards }: { cards: Card[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap) return;

    const items = Array.from(wrap.children) as HTMLElement[];
    const stacks = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;

    const reset = () =>
      items.forEach((el) => el.style.removeProperty("--covered"));

    const measure = () => {
      frame = 0;
      if (!stacks.matches || reduced.matches) return;

      // Measure everything before writing anything, so style writes don't
      // invalidate the layout the next measurement depends on.
      const tops = items.map((card) => card.getBoundingClientRect().top);
      const heights = items.map((card) => card.offsetHeight);

      items.forEach((card, i) => {
        if (i === items.length - 1) {
          card.style.setProperty("--covered", "0");
          return;
        }
        // 0 while the next card sits below this one, 1 once it fully overlaps.
        const covered = (tops[i] + heights[i] - tops[i + 1]) / heights[i];
        card.style.setProperty(
          "--covered",
          Math.min(1, Math.max(0, covered)).toFixed(3)
        );
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const onModeChange = () => {
      reset();
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    stacks.addEventListener("change", onModeChange);
    reduced.addEventListener("change", onModeChange);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      stacks.removeEventListener("change", onModeChange);
      reduced.removeEventListener("change", onModeChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Below lg each card sticks a little lower than the one before, so they
  // stack over each other under the sticky white card (which sits at top-20
  // and stays under 150px tall). Under reduced motion they scroll normally.
  // Literal strings so Tailwind can see every arbitrary value.
  const MOBILE_STICKY = [
    "sticky top-[248px]",
    "sticky top-[262px]",
    "sticky top-[276px]",
    "sticky top-[290px]",
  ];

  return (
    <div ref={ref} className="flex flex-col gap-5 lg:gap-6">
      {cards.map((card, i) => (
        <article
          key={card.title}
          style={{ zIndex: 20 + i }}
          className={`gradient-card stack-card rounded-[40px] px-8 py-12 text-white sm:px-12 sm:py-14 motion-reduce:max-lg:static lg:sticky lg:top-16 lg:min-h-[460px] lg:py-16 ${
            MOBILE_STICKY[i] ?? "sticky top-[290px]"
          }`}
        >
          <h3 className="text-title">{card.title}</h3>
          <p className="mt-7 max-w-md text-body sm:mt-9">{card.body}</p>
        </article>
      ))}
    </div>
  );
}
