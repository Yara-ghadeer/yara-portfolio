"use client";

import { useEffect, useRef } from "react";
import { register } from "./reveal-engine";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Fades and lifts its children as they scroll into view, and back out again on
 * the way up — the progress is read from scroll position, not run on a timer.
 * See reveal-engine.ts for the shared listener and globals.css for `.reveal`.
 */
export default function Reveal({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return register(el);
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
