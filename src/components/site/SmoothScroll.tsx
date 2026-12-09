"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Native scrolling — the browser owns the wheel and touch input, so there is
 * no smoothing delay between the gesture and the page moving.
 *
 * The only jobs left here:
 *  - reset to the top on navigation,
 *  - let GSAP re-measure scroll-triggered animations after the new page paints.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    let cancelled = false;
    let frame = 0;

    import("gsap/ScrollTrigger")
      .then(({ ScrollTrigger }) => {
        if (cancelled) return;
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
