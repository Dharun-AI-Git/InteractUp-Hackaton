"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Mail, MessageCircle, PartyPopper } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";
import { isValidEmail } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Toast } from "@/components/ui/Toast";
import { Reveal } from "@/components/ui/Reveal";

export function Join() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [toast, setToast] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("That email doesn't look right — check for a typo.");
      return;
    }
    setError("");
    setSubscribed(true);
    setToast(true);
    window.setTimeout(() => setToast(false), 4200);
  }

  return (
    <section id="join" className="section">
      <div className="container-x">
        <Reveal>
          <div className="glass gradient-ring relative overflow-hidden rounded-card p-7 md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-[90px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-gold/10 blur-[90px]"
            />

            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="eyebrow mb-4">
                  <MessageCircle className="h-3.5 w-3.5 text-gold-bright" />
                  Join in 30 seconds
                </p>
                <h2 className="font-display text-3xl font-normal leading-[1.05] tracking-tight balance sm:text-4xl md:text-5xl">
                  Six thousand people already decided to <span className="gradient-text">jump in</span>.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                  Step one is a WhatsApp group. No form, no fee, no interview — just say hello and
                  pick a weekend batch.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={site.whatsapp}
                    external
                    className="btn-primary px-6 py-3.5"
                    ariaLabel="Join the InteractUp WhatsApp community"
                  >
                    Join the WhatsApp community
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                  <a href={`mailto:${site.email}`} className="btn btn-ghost px-5 py-3.5">
                    <Mail className="h-4 w-4" />
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="rounded-card border border-line/12 bg-line/5 p-6 md:p-7">
                <h3 className="font-display text-xl font-normal tracking-tight">
                  Get the event calendar by email
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  One email a month: what's coming up, who won, what's open to apply.
                </p>

                <AnimatePresence mode="wait">
                  {subscribed ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-5"
                    >
                      <motion.span
                        initial={{ scale: 0.4, rotate: -25 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 280, damping: 13 }}
                        className="mb-3 inline-grid h-10 w-10 place-items-center rounded-full bg-emerald-400/20 text-emerald-300"
                      >
                        <PartyPopper className="h-5 w-5" />
                      </motion.span>
                      <p className="font-display text-lg font-normal">You're on the list.</p>
                      <p className="mt-1 text-sm text-muted">
                        We'll write to <span className="text-ink">{email}</span> when the next
                        calendar goes out.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubscribed(false);
                          setEmail("");
                        }}
                        className="mt-3 text-xs font-semibold text-emerald-300 underline underline-offset-4"
                      >
                        Add another email
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={submit}
                      noValidate
                      className="mt-5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <label htmlFor="newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          id="newsletter-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError("");
                          }}
                          aria-invalid={!!error}
                          aria-describedby={error ? "newsletter-error" : undefined}
                          placeholder="you@example.com"
                          className="w-full rounded-full border border-line/15 bg-line/5 px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-gold/60 focus:outline-none"
                        />
                        <button type="submit" className="btn btn-primary shrink-0 px-6 py-3">
                          Notify me
                        </button>
                      </div>
                      {error ? (
                        <p id="newsletter-error" role="alert" className="mt-2 pl-4 text-xs text-red-400">
                          {error}
                        </p>
                      ) : (
                        <p className="mt-2 pl-4 text-[11px] text-muted">
                          No spam. Unsubscribe in one click.
                        </p>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Toast show={toast} message="Subscribed — check your inbox for the welcome mail." onClose={() => setToast(false)} />
    </section>
  );
}
