"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { EventItem } from "@/data/events";
import { useDebounce } from "@/lib/hooks";
import { FilterBar } from "./FilterBar";
import { EventCard } from "./EventCard";
import { RegisterModal } from "./RegisterModal";

export function EventExplorer({
  items,
  limit,
  showFilters = true,
}: {
  items: EventItem[];
  limit?: number;
  showFilters?: boolean;
}) {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 250);
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<EventItem | null>(null);

  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    const order = { live: 0, upcoming: 1, closed: 2 } as const;
    return items
      .filter((e) => (category === "All" ? true : e.category === category))
      .filter((e) => {
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.tagline.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => order[a.status] - order[b.status] || +new Date(a.startDate) - +new Date(b.startDate));
  }, [items, category, debounced]);

  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters ? (
        <FilterBar
          query={query}
          onQuery={setQuery}
          category={category}
          onCategory={setCategory}
          resultCount={filtered.length}
        />
      ) : null}

      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((event) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <EventCard event={event} onRegister={setSelected} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-card border border-dashed border-line/20 p-10 text-center">
          <p className="font-display text-xl font-normal">Nothing matches that yet.</p>
          <p className="mt-2 text-sm text-muted">
            Try another category, or clear the search to see everything on the calendar.
          </p>
        </div>
      ) : null}

      <RegisterModal event={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
