"use client";

import { useEffect, useRef } from "react";
import type { JourneyItem } from "@/lib/queries";

export default function Journey({ items }: { items: JourneyItem[] }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      if (!root.current) return;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-journey-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          },
        );
        gsap.from("[data-journey-node]", {
          scale: 0,
          opacity: 0,
          stagger: 0.14,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: { trigger: element, start: "top 72%", once: true },
        });
      }, element);

      cleanup = () => ctx.revert();
    });

    return () => cleanup?.();
  }, []);

  return (
    <ol ref={root} className="relative space-y-0 pl-8 sm:pl-10">
      <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line sm:left-[9px]" />
      <span
        data-journey-line
        className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-accent sm:left-[9px]"
      />
      {items.map((item, index) => (
        <li key={item.id} className="relative pb-10 last:pb-0">
          <span
            data-journey-node
            className="absolute -left-8 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-accent bg-bg sm:-left-10"
          >
            <span className="h-[5px] w-[5px] rounded-full bg-accent" />
          </span>
          <div className="flex flex-wrap items-baseline gap-x-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-xl text-ink sm:text-2xl">{item.title}</h3>
          </div>
          {item.organisation ? (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {item.organisation}
            </p>
          ) : null}
          <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-muted">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
