"use client";

import {
  ArrowUpRight,
  GraduationCap,
  Handshake,
  Mic,
  Rocket,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { whatWeDo } from "@/data/whatWeDo";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  trophy: Trophy,
  mic: Mic,
  users: Users,
  handshake: Handshake,
  rocket: Rocket,
  graduation: GraduationCap,
};

export function WhatWeDo() {
  return (
    <Section id="programmes">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Six ways in. <span className="gradient-text">All of them free.</span>
          </>
        }
        description="From national hackathons to a campus chapter you run yourself — every InteractUp programme is built for execution, not attendance."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {whatWeDo.map((item, i) => {
          const Icon = icons[item.icon] ?? Trophy;
          return (
            <Reveal
              key={item.id}
              delay={(i % 3) * 0.06}
              className={cn(item.span === "wide" && "md:col-span-2")}
            >
              <TiltCard className="h-full">
                <GlowCard glowColor="235 235 235" className="h-full">
                  <article className="flex h-full flex-col p-7 md:p-8">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center border border-gold/40 text-gold-bright transition-transform duration-500 group-hover:-translate-y-0.5">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.4} />
                      </span>
                      <span className="font-display text-xs italic text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <p className="mt-7 text-[10px] font-medium uppercase tracking-label text-gold-bright">
                      {item.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-normal leading-tight tracking-tight md:text-[1.75rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-8">
                      {item.stat ? (
                        <span className="text-[11px] uppercase tracking-label text-muted">
                          {item.stat}
                        </span>
                      ) : (
                        <span />
                      )}
                      <ArrowUpRight
                        className="h-4 w-4 text-gold-bright opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        strokeWidth={1.4}
                      />
                    </div>
                  </article>
                </GlowCard>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
