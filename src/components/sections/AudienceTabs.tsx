"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { audiences } from "@/data/audiences";
import { cities } from "@/data/cities";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const accentClasses: Record<string, { text: string; bg: string; border: string }> = {
  violet: { text: "text-gold", bg: "bg-gold/15", border: "border-gold/40" },
  cyan: { text: "text-gold-bright", bg: "bg-gold-bright/15", border: "border-gold-bright/40" },
  amber: { text: "text-gold-dim", bg: "bg-gold-dim/15", border: "border-gold-dim/40" },
  emerald: { text: "text-gold-bright", bg: "bg-gold/10", border: "border-gold/40" },
};

export function AudienceTabs() {
  const [activeId, setActiveId] = useState(audiences[0].id);
  const active = audiences.find((a) => a.id === activeId) ?? audiences[0];
  const accent = accentClasses[active.accent];

  return (
    <Section id="audiences">
      <SectionHeading
        eyebrow="Built for four audiences"
        title={
          <>
            One community. <span className="gradient-text">Four ways in.</span>
          </>
        }
        description="Whether you're a student looking for a stage, a college building a chapter, a company needing a field team or a founder testing an idea — there is a door here for you."
      />

      <Reveal className="mt-10">
        <div
          role="tablist"
          aria-label="Choose your audience"
          className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-gold/25 bg-transparent p-1.5"
        >
          {audiences.map((a) => {
            const selected = a.id === activeId;
            return (
              <button
                key={a.id}
                role="tab"
                id={`tab-${a.id}`}
                aria-selected={selected}
                aria-controls={`panel-${a.id}`}
                onClick={() => setActiveId(a.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors duration-300 sm:text-sm",
                  selected ? "text-bg" : "text-muted hover:text-ink",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="audience-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                ) : null}
                {a.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-6 lg:grid-cols-[1.25fr_1fr]"
          >
            <div className="glass relative overflow-hidden rounded-card p-7 md:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/20 blur-[70px]"
              />
              <h3 className="font-display text-2xl font-normal leading-tight tracking-tight md:text-4xl">
                {active.headline}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                {active.blurb}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {active.points.map((p) => (
                  <li
                    key={p.title}
                    className="rounded-2xl border border-line/10 bg-line/5 p-4 transition-colors hover:border-line/25"
                  >
                    <p className="flex items-start gap-2 font-display text-sm font-normal">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", accent.text)} />
                      {p.title}
                    </p>
                    <p className="mt-1.5 pl-6 text-xs leading-relaxed text-muted">{p.text}</p>
                  </li>
                ))}
              </ul>

              <a
                href={active.ctaHref}
                className={cn(
                  "btn-ghost mt-7 px-5 py-3",
                )}
              >
                {active.cta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col gap-6">
              <div
                className={cn(
                  "glass relative flex flex-1 flex-col justify-between overflow-hidden rounded-card p-7",
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center border border-gold/40",
                    accent.bg,
                    accent.text,
                  )}
                >
                  <ArrowUpRight className="h-5 w-5" />
                </span>
                <div className="mt-8">
                  <p className="font-display text-5xl font-normal tracking-tight md:text-6xl">
                    {active.stat.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
                    {active.stat.label}
                  </p>
                </div>
              </div>

              <div className="glass rounded-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Not sure which one you are?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Join the free community first — you can pick a path later. Most members start
                  with a weekend fluency batch.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* chapter carousel — the campuses and cities that already run InteractUp */}
      <Reveal className="mt-14">
        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-gold/25" />
          <p className="whitespace-nowrap text-[10px] uppercase tracking-label text-muted">
            45+ chapters across
          </p>
          <span className="h-px flex-1 bg-gold/25" />
        </div>

        <div className="group relative mt-6 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent"
          />
          <div className="flex w-max animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
            {[...cities, ...cities].map((c, i) => (
              <span
                key={`${c.name}-${i}`}
                className="whitespace-nowrap font-display text-lg italic text-muted transition-colors hover:text-gold-bright"
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
