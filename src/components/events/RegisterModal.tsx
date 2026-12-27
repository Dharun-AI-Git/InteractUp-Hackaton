"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, MapPin, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { EventItem } from "@/data/events";
import { isValidEmail } from "@/lib/utils";
import { formatDateRange } from "@/lib/utils";
import { lenisStore } from "@/lib/lenis";
import { site } from "@/data/site";

type Errors = { name?: string; email?: string };

export function RegisterModal({
  event,
  onClose,
}: {
  event: EventItem | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!event) return;
    setDone(false);
    setErrors({});
    const t = window.setTimeout(() => firstField.current?.focus(), 120);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisStore.current?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      lenisStore.current?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [event, onClose]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setDone(true);
  }

  return (
    <AnimatePresence>
      {event ? (
        <motion.div
          className="fixed inset-0 z-[200] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close dialog"
            className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="register-title"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative w-full max-w-lg overflow-hidden rounded-card p-6 shadow-lift md:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gold/30 blur-[70px]"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-line/15 bg-line/5 text-muted transition-colors hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="chip mb-3">{event.category}</p>
            <h3 id="register-title" className="pr-8 font-display text-2xl font-normal leading-tight tracking-tight">
              {event.title}
            </h3>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-gold" />
                {formatDateRange(event.startDate, event.endDate)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold-bright" />
                {event.mode}
                {event.city ? ` · ${event.city}` : ""}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">{event.description}</p>

            {done ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-5 text-center"
              >
                <motion.span
                  initial={{ scale: 0.5, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-400/20 text-emerald-300"
                >
                  <Check className="h-6 w-6" />
                </motion.span>
                <p className="mt-3 font-display text-lg font-normal">You're in, {name.split(" ")[0]}.</p>
                <p className="mt-1 text-sm text-muted">
                  Your seat for {event.title} is noted. Join the WhatsApp group to get the brief,
                  the rules and the link.
                </p>
                <a
                  href={event.registerUrl ?? site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-4 w-full"
                >
                  Open the WhatsApp group
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="reg-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Full name
                  </label>
                  <input
                    ref={firstField}
                    id="reg-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "reg-name-error" : undefined}
                    className="w-full rounded-xl border border-line/15 bg-line/5 px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-gold/60 focus:outline-none"
                    placeholder="Your name"
                  />
                  {errors.name ? (
                    <p id="reg-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="reg-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "reg-email-error" : undefined}
                    className="w-full rounded-xl border border-line/15 bg-line/5 px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-gold/60 focus:outline-none"
                    placeholder="you@college.edu"
                  />
                  {errors.email ? (
                    <p id="reg-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <button type="submit" className="btn btn-primary w-full py-3">
                  Confirm registration
                </button>
                <p className="text-center text-[11px] text-muted">
                  Free · this demo stores nothing on a server
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
