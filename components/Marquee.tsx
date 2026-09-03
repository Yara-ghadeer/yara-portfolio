"use client";

import { useEffect, useRef, useState } from "react";

type Card = { title: string; body: string };

/** Seconds for one full pass of the card set. */
const LOOP_SECONDS = 35;

/** How long after a drag or wheel gesture before auto-scroll picks up again. */
const RESUME_DELAY_MS = 900;

/**
 * "Beyond Design" carousel.
 *
 * The card set is rendered twice and the container's scrollLeft is advanced each
 * frame; once it passes the width of one set it wraps back by exactly that
 * distance, which lands on an identical frame — so the loop has no visible seam.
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
  /**
   * The duplicate set exists only to hide the seam when the row is moving. It
   * starts off — which is also what renders on the server — and is switched on
   * once we know motion is allowed. Without this, a visitor who never sees the
   * animation just sees every card twice.
   */
  const [looping, setLooping] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLooping(!reduced.matches);
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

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

    /** Distance from one set to its duplicate: the set's width plus the gap. */
    const loopDistance = () =>
      group.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");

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

      const distance = loopDistance();
      if (distance <= 0) return;

      position += (distance / LOOP_SECONDS) * dt;
      if (position >= distance) position -= distance;
      if (position < 0) position += distance;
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
    // Dragging left past the start wraps forward, so the row feels endless both ways.
    const onScroll = () => {
      if (!held) return;
      const distance = loopDistance();
      if (distance > 0 && scroller.scrollLeft <= 0) {
        scroller.scrollLeft += distance;
      }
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

  const set = (duplicate: boolean) => (
    <div
      ref={duplicate ? undefined : groupRef}
      aria-hidden={duplicate || undefined}
      className="flex gap-5 sm:gap-6"
    >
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
        {set(false)}
        {looping ? set(true) : null}
      </div>
    </div>
  );
}
