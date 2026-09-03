"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { register } from "./reveal-engine";
import { useRevealMode } from "./RevealMode";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** useLayoutEffect warns when it runs during SSR; effects never do, so swap. */
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Is the element already far enough into the viewport to count as revealed? */
function alreadyInView(el: HTMLElement) {
  const viewport = window.innerHeight || 0;
  return el.getBoundingClientRect().top < viewport * 0.85;
}

/**
 * Reveals its children as they scroll into view.
 *
 * In the default `scroll` mode the progress is read from scroll position, so
 * the transition reverses on the way back up — see reveal-engine.ts and
 * `.reveal` in globals.css.
 *
 * In `section` mode it animates in exactly once, on first intersection, and is
 * then unobserved: no fade-out, no re-trigger.
 *
 * The hidden state sits behind a `.js` class so the page renders visible if the
 * script never runs. That class is added in a layout effect, before the browser
 * paints, and anything already on screen is marked revealed in the same pass —
 * otherwise the first paint would show the section and then fade it out. The
 * one-frame `.no-anim` covers the gap either way. Reduced motion is honoured
 * here and again in globals.css.
 */
export default function Reveal({ children, className = "" }: Props) {
  const mode = useRevealMode();
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (mode !== "section") return register(el);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Gate, settle the starting state, then unlock. The layout read forces the
    // browser to record the hidden state before transitions are allowed, so
    // nothing animates out on load — and unlike a rAF callback it cannot be
    // deferred by a throttled or backgrounded tab.
    el.classList.add("js", "no-anim");
    if (reduced || alreadyInView(el)) el.classList.add("is-in");
    void el.offsetHeight;
    el.classList.remove("no-anim");

    if (reduced || el.classList.contains("is-in")) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      // Height-independent: fires once the section is 15% of the viewport in,
      // which a threshold alone cannot do for a section taller than the screen.
      { rootMargin: "0px 0px -15% 0px", threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode]);

  return (
    <div
      ref={ref}
      className={`${mode === "section" ? "section-reveal" : "reveal"} ${className}`}
    >
      {children}
    </div>
  );
}
