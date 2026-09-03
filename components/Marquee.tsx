"use client";

import { useEffect, useRef } from "react";

type Card = { title: string; body: string };

/** Seconds for one full pass of the card set. */
const LOOP_SECONDS = 35;

/** How long after a drag or wheel gesture before auto-scroll picks up again. */
const RESUME_DELAY_MS = 900;

/**
 * "Beyond Design" carousel.
 *
 * Each card appears exactly once. The container's scrollLeft is advanced every
 * frame and reverses at each end, so the row drifts back and forth rather than
 * looping — a seamless loop would need the set duplicated, which shows as every
 * card appearing twice to anyone who sees the row standing still.
 *
 * Driving a real scroll container (rather than animating a transform) means
 * native drag and swipe work for free. Auto-scroll pauses on hover, pauses while
 * the user is dragging or wheeling, and stays off entirely under reduced motion,
 * where this is simply a scrollable row.
 *
 * The scroller deliberately has no horizontal padding: a leading inset would
 * make the content non-periodic and the wrap would visibly jump.
 */
export default function Marquee({ cards }: { cards: Card[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    const group = groupRef.current;
    if (!scroller || !track || !group) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");

    let frame = 0;
    let last = 0;
    let hovered = false;
    let held = false;
    let resume = 0;
    /**
     * Scroll position kept as a float. Reading scrollLeft back each frame would
     * quantise to device pixels and round the sub-pixel step up every time,
     * which ran the loop ~20% fast and drifted. Resynced from the DOM whenever
     * the user takes over.
     */
    let position = 0;

    /** How far the row can travel before it runs out of cards. */
    const travel = () => scroller.scrollWidth - scroller.clientWidth;
    let direction = 1;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!last) {
        last = now;
        return;
      }
      // Clamp so a backgrounded tab doesn't resume with one huge jump.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (hovered || held || reduced.matches) {
        position = scroller.scrollLeft; // the user is driving; follow them
        return;
      }

      const distance = travel();
      if (distance <= 0) return;

      position += direction * (distance / LOOP_SECONDS) * dt;
      if (position >= distance) {
        position = distance;
        direction = -1;
      } else if (position <= 0) {
        position = 0;
        direction = 1;
      }
      scroller.scrollLeft = position;
    };

    const holdNow = () => {
      held = true;
      window.clearTimeout(resume);
    };
    const releaseSoon = () => {
      window.clearTimeout(resume);
      resume = window.setTimeout(() => {
        held = false;
      }, RESUME_DELAY_MS);
    };

    const onEnter = () => {
      if (canHover.matches) hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };
    const onWheel = () => {
      holdNow();
      releaseSoon();
    };
    // Follow the user's own scrolling, and set off in the direction with room.
    const onScroll = () => {
      if (!held) return;
      position = scroller.scrollLeft;
      direction = position >= travel() ? -1 : 1;
    };
    const onVisibility = () => {
      last = 0;
    };

    frame = requestAnimationFrame(tick);
    scroller.addEventListener("mouseenter", onEnter);
    scroller.addEventListener("mouseleave", onLeave);
    scroller.addEventListener("pointerdown", holdNow);
    scroller.addEventListener("pointerup", releaseSoon);
    scroller.addEventListener("pointercancel", releaseSoon);
    scroller.addEventListener("touchend", releaseSoon);
    scroller.addEventListener("wheel", onWheel, { passive: true });
    scroller.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resume);
      scroller.removeEventListener("mouseenter", onEnter);
      scroller.removeEventListener("mouseleave", onLeave);
      scroller.removeEventListener("pointerdown", holdNow);
      scroller.removeEventListener("pointerup", releaseSoon);
      scroller.removeEventListener("pointercancel", releaseSoon);
      scroller.removeEventListener("touchend", releaseSoon);
      scroller.removeEventListener("wheel", onWheel);
      scroller.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const set = () => (
    <div ref={groupRef} className="flex gap-5 sm:gap-6">
      {cards.map((card) => (
        <article
          key={card.title}
          className="gradient-card flex w-[80vw] shrink-0 flex-col rounded-[40px] px-8 py-12 text-white sm:w-[380px] sm:px-12 sm:py-14 lg:py-16"
        >
          <h3 className="text-micro text-muted">{card.title}</h3>
          <p className="mt-7 text-micro sm:mt-9">{card.body}</p>
        </article>
      ))}
    </div>
  );

  return (
    <div
      ref={scrollerRef}
      style={{ scrollBehavior: "auto" }}
      className="no-scrollbar overflow-x-auto"
    >
      <div ref={trackRef} className="flex w-max gap-5 sm:gap-6">
        {set()}
      </div>
    </div>
  );
}
