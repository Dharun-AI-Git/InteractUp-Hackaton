"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { initials } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";


function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="glass flex w-[320px] shrink-0 flex-col gap-4 rounded-card p-6 sm:w-[380px]">
      <Quote className="h-5 w-5 text-gold-bright" />
      <blockquote className="text-sm leading-relaxed text-ink/90">“{t.quote}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 bg-transparent font-display text-sm italic text-gold-bright"
        >
          {initials(t.name)}
        </span>
        <span>
          <span className="block text-sm font-semibold">{t.name}</span>
          <span className="block text-xs text-muted">
            {t.role} · {t.city}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const row = [...testimonials, ...testimonials];

  return (
    <Section id="community" className="overflow-hidden">
      <SectionHeading
        eyebrow="Member voices"
        title={
          <>
            From the people <span className="gradient-text">in the room</span>.
          </>
        }
        description="Hover to pause. Every quote is from a member of the community."
        align="center"
      />

      <Reveal className="relative mt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-bg to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-bg to-transparent"
        />

        <div className="group flex overflow-hidden">
          <div className="flex w-max animate-marquee gap-5 pr-5 group-hover:[animation-play-state:paused]">
            {row.map((t, i) => (
              <Card key={`${t.name}-${i}`} t={t} />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-sm text-muted">
          <span>6,000+ members</span>
          <span className="hidden h-1 w-1 rounded-full bg-muted sm:block" />
          <span>45+ campus chapters</span>
          <span className="hidden h-1 w-1 rounded-full bg-muted sm:block" />
          <span>8 free programmes</span>
          <span className="hidden h-1 w-1 rounded-full bg-muted sm:block" />
          <span>45+ cities</span>
        </div>
      </Reveal>
    </Section>
  );
}
