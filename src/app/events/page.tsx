import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { events } from "@/data/events";
import { EventExplorer } from "@/components/events/EventExplorer";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Events & Hackathons",
  description:
    "Every InteractUp competition, hackathon, live project cohort and weekend batch on one calendar — free to enter.",
};

export default function EventsPage() {
  return (
    <>
      <div className="relative overflow-hidden pb-6 pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gold/25 blur-[120px]"
        />
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back home
          </Link>
          <h1 className="font-display text-4xl font-normal leading-[1.02] tracking-tight balance sm:text-5xl md:text-6xl">
            Every room you can walk <span className="gradient-text">into</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            National competitions, hackathons, live project cohorts and weekend batches. Filter by
            track, search by name, and register in a few seconds.
          </p>
        </div>
      </div>

      <Section className="!pt-8">
        <EventExplorer items={events} />
      </Section>
    </>
  );
}
