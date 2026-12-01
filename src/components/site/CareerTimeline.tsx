"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { JourneyItem } from "@/lib/queries";

/**
 * Editorial career timeline. Numbers are large enough to read as structure,
 * the gold rail connects the milestones, and each entry expands to reveal the
 * detail stored in the CMS.
 */
export default function CareerTimeline({ items }: { items: JourneyItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <p className="border-t border-line py-10 text-sm text-muted">
        No milestones published yet. Add them in the Command Center → Experience.
      </p>
    );
  }

  return (
    <ol className="relative">
      <span
        aria-hidden
        className="absolute bottom-0 left-[13px] top-0 w-px bg-gradient-to-b from-accent/60 via-line-strong to-transparent sm:left-[19px]"
      />
      {items.map((item, index) => {
        const open = openId === item.id;
        return (
          <li key={item.id} className="relative border-t border-line first:border-t-0">
            <span
              aria-hidden
              className="absolute left-[8px] top-9 h-[11px] w-[11px] rounded-full border border-accent bg-bg sm:left-[14px]"
            >
              <span className="absolute inset-[2.5px] rounded-full bg-accent" />
            </span>

            <div className="grid gap-x-8 gap-y-4 py-8 pl-10 sm:grid-cols-[86px_1fr_auto] sm:pl-14">
              <p
                aria-hidden
                className="font-display text-[clamp(2.4rem,4.4vw,3.4rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)]"
              >
                {String(index + 1).padStart(2, "0")}
              </p>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="border border-accent/35 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                    {item.category || "Milestone"}
                  </span>
                  {item.period ? (
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      {item.period}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 font-display text-[clamp(1.35rem,2.6vw,1.9rem)] leading-tight tracking-[-0.025em] text-ink">
                  {item.title}
                </h3>
                {item.organisation ? (
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#b5b5b5]">
                    {item.organisation}
                  </p>
                ) : null}
                <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-muted">
                  {item.description}
                </p>

                {item.details ? (
                  <div
                    className={`grid transition-all duration-300 ${
                      open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[64ch] border-l border-accent/50 pl-4 text-[13px] leading-relaxed text-[#b8b8b8]">
                        {item.details}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>

              {item.details ? (
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  aria-expanded={open}
                  className="inline-flex h-9 shrink-0 items-center gap-2 self-start border border-line px-3 font-mono text-[8px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {open ? <Minus size={11} aria-hidden /> : <Plus size={11} aria-hidden />}
                  {open ? "Less" : "Details"}
                </button>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
