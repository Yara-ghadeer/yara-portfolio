"use client";

import { createContext, useContext } from "react";

/**
 * How a page reveals its sections.
 *
 *   scroll  — the shared scroll-linked engine: progress tracks scroll position
 *             and the transition reverses on the way back up.
 *   section — each section animates in once on first intersection and stays.
 *
 * Opt-in per case so switching one study's treatment leaves the others alone.
 */
export type RevealModeValue = "scroll" | "section";

const RevealModeContext = createContext<RevealModeValue>("scroll");

export const useRevealMode = () => useContext(RevealModeContext);

export default function RevealMode({
  mode,
  children,
}: {
  mode: RevealModeValue;
  children: React.ReactNode;
}) {
  return (
    <RevealModeContext.Provider value={mode}>
      {children}
    </RevealModeContext.Provider>
  );
}
