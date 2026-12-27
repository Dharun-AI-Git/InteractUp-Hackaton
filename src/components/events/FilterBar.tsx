"use client";

import { Search, X } from "lucide-react";
import { categories } from "@/data/events";
import { cn } from "@/lib/utils";

export function FilterBar({
  query,
  onQuery,
  category,
  onCategory,
  resultCount,
}: {
  query: string;
  onQuery: (v: string) => void;
  category: string;
  onCategory: (v: string) => void;
  resultCount: number;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300",
              category === c
                ? "border-transparent bg-ink text-bg"
                : "border-line/15 bg-line/5 text-muted hover:text-ink",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <label className="relative flex-1 lg:w-72">
          <span className="sr-only">Search events</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search events…"
            className="w-full rounded-full border border-line/15 bg-line/5 py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-muted focus:border-gold/60 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </label>
        <span className="hidden whitespace-nowrap text-xs text-muted sm:block">
          {resultCount} {resultCount === 1 ? "event" : "events"}
        </span>
      </div>
    </div>
  );
}
