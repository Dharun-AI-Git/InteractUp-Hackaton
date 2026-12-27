"use client";

import { useEffect, useState } from "react";
import { differenceInSeconds } from "date-fns";
import { cn } from "@/lib/utils";

type Parts = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

function breakdown(target: string): Parts {
  const secs = Math.max(0, differenceInSeconds(new Date(target), new Date()));
  return {
    days: Math.floor(secs / 86400),
    hours: Math.floor((secs % 86400) / 3600),
    minutes: Math.floor((secs % 3600) / 60),
    seconds: secs % 60,
    done: secs === 0,
  };
}

export function Countdown({
  target,
  compact = false,
  className,
}: {
  target: string;
  compact?: boolean;
  className?: string;
}) {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(breakdown(target));
    const id = window.setInterval(() => setParts(breakdown(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const cells: Array<[string, number]> = parts
    ? [
        ["Days", parts.days],
        ["Hrs", parts.hours],
        ["Min", parts.minutes],
        ["Sec", parts.seconds],
      ]
    : [];

  if (parts?.done) {
    return <span className={cn("text-xs font-semibold text-muted", className)}>Closed</span>;
  }

  return (
    <div className={cn("flex items-center gap-1.5", className)} aria-live="off">
      {cells.map(([label, value]) => (
        <div
          key={label}
          className={cn(
            "rounded-lg border border-line/10 bg-line/5 text-center tabular-nums",
            compact ? "min-w-[42px] px-1.5 py-1" : "min-w-[58px] px-2 py-1.5",
          )}
        >
          <span
            className={cn(
              "block font-display font-normal leading-none",
              compact ? "text-sm" : "text-xl",
            )}
          >
            {String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.14em] text-muted">
            {label}
          </span>
        </div>
      ))}
      {!parts ? <span className="sr-only">Loading countdown</span> : null}
    </div>
  );
}
