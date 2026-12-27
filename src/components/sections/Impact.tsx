"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Globe2 } from "lucide-react";
import { cities } from "@/data/cities";
import { stats } from "@/data/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SceneGate } from "@/components/three/SceneGate";

const GlobeScene = dynamic(() => import("@/components/three/GlobeScene"), {
  ssr: false,
  loading: () => null,
});

const indiaCities = cities.filter((c) => !c.intl).map((c) => c.name);
const intlCities = cities.filter((c) => c.intl).map((c) => c.name);

function GlobeFallback() {
  return (
    <div aria-hidden className="grid h-full w-full place-items-center">
      <div className="h-64 w-64 rounded-full bg-gradient-to-br from-gold/25 via-gold-bright/15 to-transparent blur-2xl" />
    </div>
  );
}

export function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });

  return (
    <Section id="impact">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Reach & impact"
            title={
              <>
                From Delhi to <span className="gradient-text">45+ cities</span> — and a call away
                from anywhere.
              </>
            }
            description="Campus chapters, live project cohorts and monthly global meets put a national network within one WhatsApp group of your seat."
          />

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <Reveal key={s.label}>
                <p className="font-display text-3xl font-normal tracking-tight md:text-4xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-10">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              <Globe2 className="h-4 w-4 text-gold-bright" />
              India
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {indiaCities.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              <Globe2 className="h-4 w-4 text-gold-dim" />
              Global meets
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {intlCities.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div ref={ref} className="relative h-[380px] w-full md:h-[520px]">
          <SceneGate fallback={<GlobeFallback />}>
            <GlobeScene active={inView} />
          </SceneGate>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent"
          />
          <p className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>India — white</span>
            <span className="h-1 w-1 rounded-full bg-gold/60" />
            <span>Global — grey</span>
          </p>
        </div>
      </div>
    </Section>
  );
}
