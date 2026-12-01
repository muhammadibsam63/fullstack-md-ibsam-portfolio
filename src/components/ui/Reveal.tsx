"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "ul" | "li" | "header" | "article";
  delay?: number;
};

/**
 * Scroll reveal that never hides content permanently: only elements that start
 * below the viewport are prepared, and an IntersectionObserver restores them.
 */
export default function Reveal({ children, className, as = "div", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal-item]"));
    if (items.length === 0) return;

    const prepared = items.filter((item) => {
      const rect = item.getBoundingClientRect();
      return rect.top > window.innerHeight * 0.94;
    });
    if (prepared.length === 0) return;

    prepared.forEach((item, index) => {
      item.style.opacity = "0";
      item.style.transform = "translate3d(0, 26px, 0)";
      item.style.transition = `opacity 900ms cubic-bezier(.16,1,.3,1) ${delay + index * 70}ms, transform 900ms cubic-bezier(.16,1,.3,1) ${delay + index * 70}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          target.style.opacity = "1";
          target.style.transform = "translate3d(0, 0, 0)";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    prepared.forEach((item) => observer.observe(item));

    const safety = window.setTimeout(() => {
      prepared.forEach((item) => {
        if (item.style.opacity === "0") {
          item.style.opacity = "1";
          item.style.transform = "none";
        }
      });
    }, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [delay]);

  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  );
}

