"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Flame } from "lucide-react";
import { events, featuredEvent } from "@/data/events";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Countdown } from "@/components/events/Countdown";
import { EventExplorer } from "@/components/events/EventExplorer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { formatDateRange } from "@/lib/utils";

export function Events() {
  const f = featuredEvent;

  return (
    <Section id="events">
      <SectionHeading
        eyebrow="Events & hackathons"
        title={
          <>
            The calendar is <span className="gradient-text">open</span>.
          </>
        }
        description="National competitions, hackathons, live project cohorts and weekend batches. Every one of them is free to enter."
      />

      {/* Featured event */}
      <Reveal className="mt-12">
        <div className="glass gradient-ring relative overflow-hidden rounded-card p-6 md:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold/30 blur-[80px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-gold-bright/20 blur-[80px]"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow mb-4">
                <Flame className="h-3.5 w-3.5 text-gold-dim" />
                Happening now · featured
              </p>
              <h3 className="font-display text-3xl font-normal leading-[1.05] tracking-tight balance md:text-5xl">
                {f.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                {f.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {f.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={f.registerUrl}
                  external
                  className="btn-primary px-6 py-3.5"
                  ariaLabel="Join the Nexus hackathon WhatsApp group"
                >
                  Join the hackathon group
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <Link href="/events" className="btn btn-ghost px-5 py-3.5">
                  All events
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-line/10 bg-line/5 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Closes {formatDateRange(f.startDate, f.endDate).split("→").pop()}
              </p>
              <Countdown target={f.endDate} className="mt-3" />
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Team</dt>
                  <dd className="mt-0.5 font-display font-normal">{f.teamSize}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Entry</dt>
                  <dd className="mt-0.5 font-display font-normal">{f.fee}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Mode</dt>
                  <dd className="mt-0.5 font-display font-normal">{f.mode}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">Rounds</dt>
                  <dd className="mt-0.5 font-display font-normal">3</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Explorer */}
      <div className="mt-16">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-2xl font-normal tracking-tight">
            Find your next room
          </h3>
          <p className="text-sm text-muted">
            {events.length} events · filter by track or search
          </p>
        </Reveal>
        <EventExplorer items={events} limit={6} />
        <div className="mt-8">
          <Link
            href="/events"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink"
          >
            <span className="relative">
              See all {events.length} events
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-bright transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </Section>
  );
}
