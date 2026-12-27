"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyScroll } from "@/lib/scroll";
import { journey } from "@/data/journey";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { SceneGate } from "@/components/three/SceneGate";

const JourneyScene = dynamic(() => import("@/components/three/JourneyScene"), {
  ssr: false,
  loading: () => null,
});

function JourneyFallback() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-[120px]" />
    </div>
  );
}

export function JourneySection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(wrapRef, { amount: 0.05 });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const el = wrapRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          journeyScroll.current = self.progress;
          const i = Math.min(journey.length - 1, Math.floor(self.progress * journey.length));
          setIndex(i);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  const active = journey[Math.min(index, journey.length - 1)];

  if (reduced) {
    return (
      <section id="journey" className="section">
        <div className="container-x">
          <p className="eyebrow mb-4">The journey</p>
          <h2 className="font-display text-4xl font-normal tracking-tight sm:text-5xl">
            From one room in Delhi to 45+ campuses.
          </h2>
          <ol className="mt-12 space-y-6 border-l border-line/15 pl-6">
            {journey.map((n) => (
              <li key={n.title} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gold-bright" />
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{n.year}</p>
                <p className="mt-1 font-display text-xl font-normal">{n.title}</p>
                <p className="mt-1 max-w-xl text-sm text-muted">{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section id="journey" ref={wrapRef} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <SceneGate fallback={<JourneyFallback />}>
            <JourneyScene active={inView} />
          </SceneGate>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[min(680px,72vw)] bg-gradient-to-r from-bg via-bg/80 to-transparent"
        />

        <div className="container-x relative">
          <p className="eyebrow mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-bright" />
            The journey · scroll to travel
          </p>

          <div className="max-w-xl">
            <p className="font-display text-[clamp(3rem,9vw,6rem)] font-normal leading-none tracking-tight">
              <span className="gradient-text">{active.year}</span>
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight sm:text-4xl md:text-5xl">
              {active.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{active.text}</p>
            {active.metric ? (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line/15 bg-line/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em]">
                {active.metric}
              </p>
            ) : null}
          </div>

          <ol className="absolute bottom-0 left-0 right-0 mt-10 flex flex-wrap gap-2 px-1">
            {journey.map((n, i) => (
              <li
                key={n.title}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors duration-500",
                  i <= index ? "bg-gradient-to-r from-gold to-gold-bright" : "bg-line/15",
                )}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
