"use client";

import { Quote, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const pillars = [
  { title: "Always free", text: "Every batch, battle and project — ₹0." },
  { title: "Every discipline", text: "Engineering, medical, law, management, commerce, arts." },
  { title: "Online + on-ground", text: "Global meets and 45+ cities of field work." },
  { title: "Led by members", text: "National committees run the show." },
];

export function About() {
  return (
    <Section id="about" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-gold/15 blur-[140px]"
      />

      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-dim" />
              Who we are
            </p>
            <h2 className="font-display text-4xl font-normal leading-[1.05] tracking-tight balance sm:text-5xl">
              A room where you speak <span className="gradient-text">before</span> you feel ready.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted pretty md:text-lg">
              InteractUp is a registered national-level NGO founded in 2025 in New Delhi. We are
              building a generation that can think on its feet — through weekly fluency batches,
              national competitions, live industry projects and a network that actually replies.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <blockquote className="glass mt-8 rounded-card p-6">
              <Quote className="mb-3 h-5 w-5 text-gold-bright" />
              <p className="font-display text-xl leading-snug tracking-tight md:text-2xl">
                “You don't have to be great to start, but you have to start to be great.”
              </p>
              <footer className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">
                The InteractUp promise
              </footer>
            </blockquote>
          </Reveal>
        </div>

        <div className="relative">
          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              {/* rotating gradient ring — the floating badge */}
              <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#E8E8E8,#9A9A9A,#5A5A5A,#E8E8E8)] opacity-30 blur-[1px]" />
              <div className="absolute inset-[4px] rounded-full bg-bg" />
              <div className="absolute inset-[22px] rounded-full border border-gold/15" />

              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <p className="font-display text-6xl font-normal tracking-tight md:text-7xl">
                    6,000<span className="gradient-text">+</span>
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
                    members · 45+ campuses
                  </p>
                </div>
              </div>

              <div className="glass absolute -left-4 top-8 animate-floaty rounded-2xl px-4 py-3">
                <p className="flex items-center gap-2 text-xs font-semibold">
                  <ShieldCheck className="h-4 w-4 text-gold-bright" />
                  Registered NGO
                </p>
              </div>
              <div
                className="glass absolute -right-2 bottom-14 animate-floaty rounded-2xl px-4 py-3"
                style={{ animationDelay: "1.4s" }}
              >
                <p className="flex items-center gap-2 text-xs font-semibold">
                  <Sparkles className="h-4 w-4 text-gold-dim" />
                  100% free
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <div className="glass h-full rounded-card p-5">
              <p className="font-display text-base font-normal">{p.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
