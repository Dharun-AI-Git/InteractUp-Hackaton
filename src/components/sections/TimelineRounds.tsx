"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy } from "lucide-react";
import { rounds } from "@/data/rounds";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

function NodeMarker({ index }: { index: number }) {
  return (
    <div aria-hidden className="relative h-16 w-16 [perspective:420px]">
      <div className="absolute inset-0 rounded-full border border-gold-bright/50 bg-gold-bright/10 [transform:rotateX(58deg)] shadow-[0_0_34px_rgba(245,245,245,0.18)]" />
      <div className="absolute inset-0 rounded-full border border-gold/40 [transform:rotateX(58deg)_translateZ(14px)]" />
      <div className="absolute inset-[22px] rounded-full bg-gradient-to-br from-gold to-gold-bright shadow-[0_0_20px_rgba(245,245,245,0.35)]" />
      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-display text-[10px] font-bold tracking-[0.2em] text-muted">
        0{index + 1}
      </span>
    </div>
  );
}

function RoundCard({ round, index }: { round: (typeof rounds)[number]; index: number }) {
  return (
    <article className="glass flex h-full w-[min(86vw,520px)] shrink-0 flex-col rounded-card p-7 md:p-9">
      <NodeMarker index={index} />
      <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-gold-bright">
        {round.label}
      </p>
      <h3 className="mt-3 font-display text-2xl font-normal leading-tight tracking-tight md:text-4xl">
        {round.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{round.text}</p>
      <p className="mt-5 text-xs leading-relaxed text-muted">{round.detail}</p>
      <p className="mt-auto pt-8 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        {round.window}
      </p>
    </article>
  );
}

export function TimelineRounds() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const i = Math.min(rounds.length - 1, Math.floor(self.progress * rounds.length));
            setActive(i);
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <section id="rounds" className="section">
        <div className="container-x">
          <p className="eyebrow mb-4">The hackathon</p>
          <h2 className="font-display text-4xl font-normal tracking-tight sm:text-5xl">
            Three rounds. One winning team.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {rounds.map((r, i) => (
              <RoundCard key={r.id} round={r} index={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="rounds"
      ref={sectionRef}
      className="relative flex h-screen flex-col justify-center overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]"
      />

      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">
              <Trophy className="h-3.5 w-3.5 text-gold-dim" />
              InteractUp Nexus · National Hackathon
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-tight balance sm:text-5xl md:text-6xl">
              Three rounds. <span className="gradient-text">One winning team.</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-relaxed text-muted lg:block">
            Scroll to move through the rounds. Each one is a project challenge with its own brief.
          </p>
        </div>

        {/* progress rail */}
        <div className="mt-10 flex items-center gap-4">
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line/15">
            <div
              ref={barRef}
              className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-bright to-gold-dim"
            />
          </div>
          <span className="font-display text-xs font-normal tabular-nums text-muted">
            {String(active + 1).padStart(2, "0")} / 0{rounds.length}
          </span>
        </div>
      </div>

      <div className="mt-10 overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-5 pl-[max(1.25rem,calc((100vw-1200px)/2+1.5rem))] pr-[max(1.25rem,calc((100vw-1200px)/2+1.5rem))]"
        >
          {rounds.map((r, i) => (
            <div key={r.id} className={cn("h-[62vh] max-h-[560px]", i === active && "opacity-100")}>
              <RoundCard round={r} index={i} />
            </div>
          ))}
          <div className="glass flex h-full w-[min(86vw,380px)] shrink-0 flex-col justify-center rounded-card p-8 text-center">
            <p className="font-display text-5xl font-normal gradient-text">1</p>
            <p className="mt-3 font-display text-xl font-normal">winning team</p>
            <p className="mt-3 text-sm text-muted">
              Join the hackathon WhatsApp group to get the Round 1 brief and submission details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
