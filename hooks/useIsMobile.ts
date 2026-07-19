"use client";

import { useState, useEffect } from "react";

/**
 * Returns true when the viewport width is below the `md` breakpoint (768 px).
 * Uses a ResizeObserver-backed approach so it stays accurate after orientation
 * changes and window resizes without causing hydration mismatches.
 */
export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    // Set initial value
    setIsMobile(mql.matches);

    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [breakpoint]);

  return isMobile;
}
