"use client";

import { CalendarDays, MapPin, Trophy, Users } from "lucide-react";
import type { EventItem } from "@/data/events";
import { cn, formatDateRange } from "@/lib/utils";
import { Countdown } from "./Countdown";

const statusStyles: Record<string, { label: string; className: string; dot: string }> = {
  live: {
    label: "Live now",
    className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  upcoming: {
    label: "Open",
    className: "border-gold-bright/30 bg-gold-bright/10 text-gold-bright",
    dot: "bg-gold-bright",
  },
  closed: {
    label: "Completed",
    className: "border-line/15 bg-line/5 text-muted",
    dot: "bg-muted",
  },
};

export function EventCard({
  event,
  onRegister,
  className,
}: {
  event: EventItem;
  onRegister: (e: EventItem) => void;
  className?: string;
}) {
  const status = statusStyles[event.status];
  const isClosed = event.status === "closed";

  return (
    <article
      className={cn(
        "card group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip">{event.category}</span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
            status.className,
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              status.dot,
              event.status === "live" && "animate-pulse",
            )}
          />
          {status.label}
        </span>
        {event.featured ? (
          <span className="ml-auto text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dim">
            Featured
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 font-display text-xl font-normal leading-snug tracking-tight">
        {event.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{event.tagline}</p>

      <ul className="mt-5 space-y-2 text-xs text-muted">
        <li className="flex items-center gap-2">
          <CalendarDays className="h-3.5 w-3.5 text-gold" />
          {formatDateRange(event.startDate, event.endDate)}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-gold-bright" />
          {event.mode}
          {event.city ? ` · ${event.city}` : ""}
        </li>
        <li className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 text-gold-dim" />
          {event.teamSize} · {event.fee}
        </li>
        {event.prize ? (
          <li className="flex items-center gap-2">
            <Trophy className="h-3.5 w-3.5 text-gold-dim" />
            {event.prize}
          </li>
        ) : null}
      </ul>

      {event.result ? (
        <p className="mt-4 rounded-xl border border-line/10 bg-line/5 p-3 text-xs leading-relaxed text-muted">
          <span className="font-semibold text-ink">Winners · </span>
          {event.result}
        </p>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        {!isClosed ? (
          <Countdown target={event.startDate} compact />
        ) : (
          <span className="text-xs text-muted">Archived</span>
        )}
        <button
          type="button"
          onClick={() => onRegister(event)}
          className={cn(
            "btn px-4 py-2 text-xs",
            isClosed ? "btn-ghost" : "btn-primary",
          )}
          aria-label={isClosed ? `View details of ${event.title}` : `Register for ${event.title}`}
        >
          {isClosed ? "View details" : "Register"}
        </button>
      </div>
    </article>
  );
}
