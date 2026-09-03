"use client";

import { useEffect, useRef } from "react";
import { useRevealMode } from "../RevealMode";

type Props = {
  as?: "div" | "ol" | "dl";
  className?: string;
  children: React.ReactNode;
};

/**
 * Fades its direct children up 12px as each enters the viewport, staggered by
 * position within its visual row.
 *
 * Deliberately not the site's shared reveal engine: that one is scroll-linked
 * and reverses on the way back up. Here each child animates in exactly once and
 * is then unobserved.
 *
 * The hidden state sits behind a `.js` class added at runtime, so if the script
 * never runs the content renders visible rather than stranded at opacity 0.
 * Reduced motion is honoured twice — an early return here, and a media query in
 * globals.css.
 */
export default function StaggerReveal({
  as: Tag = "div",
  className = "",
  children,
}: Props) {
  const mode = useRevealMode();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    const cells = Array.from(host.children) as HTMLElement[];
    // Section-mode pages use a slightly longer beat between cells.
    const step = mode === "section" ? 80 : 60;
    host.classList.add("js");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cells.forEach((cell) => cell.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const cell = entry.target as HTMLElement;
          const row = cells.filter(
            (other) => Math.abs(other.offsetTop - cell.offsetTop) < 4,
          );
          cell.style.transitionDelay = `${row.indexOf(cell) * step}ms`;
          cell.classList.add("is-in");
          observer.unobserve(cell);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    cells.forEach((cell) => observer.observe(cell));
    return () => observer.disconnect();
  }, [mode]);

  return (
    // @ts-expect-error — one ref type across the three allowed tags
    <Tag ref={ref} className={`stagger ${className}`}>
      {children}
    </Tag>
  );
}
