"use client";

import { ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { stats } from "@/data/site";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitWords } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-32"
    >
      {/* static backdrop — no 3D object */}
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 -z-20 h-[460px] w-[460px] rounded-full bg-gold/20 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 -z-20 h-[420px] w-[420px] rounded-full bg-gold-bright/12 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-gold/20 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-2 top-1/2 -z-10 hidden h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-gold/10 lg:block"
      />

      <div className="container-x relative">
        <p className="eyebrow mb-6">
          <Sparkles className="h-3.5 w-3.5 text-gold-dim" />
          National-level youth NGO · 6,000+ members · 45+ campus chapters
        </p>

        <h1 className="font-display text-[clamp(2.7rem,8vw,6.5rem)] font-normal leading-[0.95] tracking-[-0.03em]">
          <span className="block">
            <SplitWords text="Don't just watch." />
          </span>
          <span className="block text-glow">
            <SplitWords text="Jump in." wordClassName="gradient-text" />
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-muted pretty md:text-lg">
          A 100% free public speaking, leadership and live-project community for students,
          professionals and founders. Conquer stage fear, master the room, and execute real work
          across 45+ Indian cities.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <MagneticButton
            href="#events"
            className="btn-gold px-6 py-3.5"
            onClick={() => {
              document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
            }}
            ariaLabel="Explore events and hackathons"
          >
            Explore events
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#partner" className="btn-ghost px-6 py-3.5" ariaLabel="Partner with InteractUp">
            Partner with us
          </MagneticButton>
          <span className="ml-1 text-xs text-muted">No fee. No gatekeeping. Just show up.</span>
        </div>

        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{s.label}</dt>
              <dd className="mt-1 font-display text-3xl font-normal tracking-tight md:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink md:flex"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        Scroll
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
