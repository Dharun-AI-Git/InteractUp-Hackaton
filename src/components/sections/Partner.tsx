"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Check, GraduationCap, Handshake, Rocket } from "lucide-react";
import { useState } from "react";
import { isValidEmail } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Toast } from "@/components/ui/Toast";

type Fields = { name: string; org: string; email: string; type: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const orgTypes = ["College / institution", "Company / brand", "Startup / founder", "Community", "Other"];

const nextSteps = [
  { icon: Handshake, title: "A 20-minute call", text: "We understand what you need and who it is for." },
  { icon: Building2, title: "A scoped proposal", text: "Cities, cohort size, deliverables and a timeline." },
  { icon: Rocket, title: "Pilot in one city", text: "Start small, measure it, then scale across 45+ cities." },
];

export function Partner() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    org: "",
    email: "",
    type: orgTypes[0],
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = "Tell us who we're talking to.";
    if (fields.org.trim().length < 2) next.org = "Add your college, company or community.";
    if (!isValidEmail(fields.email)) next.email = "Enter a valid work email.";
    if (fields.message.trim().length < 12) next.message = "A line or two about what you need helps.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    setToast(true);
    window.setTimeout(() => setToast(false), 4200);
  }

  const fieldClass =
    "w-full rounded-xl border border-line/15 bg-line/5 px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-gold/60 focus:outline-none";

  return (
    <Section id="partner">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Colleges · companies · communities"
            title={
              <>
                Bring InteractUp to your <span className="gradient-text">campus or brand</span>.
              </>
            }
            description="Run a chapter, commission a field project, host a competition or co-create an event. We reply to every serious request within two working days."
          />

          <ol className="mt-10 space-y-4">
            {nextSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <li className="glass flex items-start gap-4 rounded-card p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-gold/40 text-gold-bright">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-base font-normal">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.1} className="mt-8">
            <div className="flex flex-wrap gap-2">
              <span className="chip">
                <GraduationCap className="h-3.5 w-3.5" /> 45+ campus chapters
              </span>
              <span className="chip">
                <Building2 className="h-3.5 w-3.5" /> 45+ cities
              </span>
              <span className="chip">
                <Rocket className="h-3.5 w-3.5" /> Pan-India cohorts
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="glass rounded-card p-6 md:p-8">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 text-center"
              >
                <motion.span
                  initial={{ scale: 0.4, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-400/20 text-emerald-300"
                >
                  <Check className="h-7 w-7" />
                </motion.span>
                <h3 className="mt-5 font-display text-2xl font-normal tracking-tight">
                  Request received.
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  Thanks {fields.name.split(" ")[0]} — we'll reply to{" "}
                  <span className="text-ink">{fields.email}</span> with a time for a 20-minute call.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setFields({ name: "", org: "", email: "", type: orgTypes[0], message: "" });
                  }}
                  className="btn btn-ghost mt-6 px-5 py-2.5 text-xs"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Your name
                    </label>
                    <input
                      id="p-name"
                      value={fields.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      className={fieldClass}
                      placeholder="Full name"
                    />
                    {errors.name ? <p className="mt-1.5 text-xs text-red-400">{errors.name}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="p-org" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Organisation
                    </label>
                    <input
                      id="p-org"
                      value={fields.org}
                      onChange={(e) => update("org", e.target.value)}
                      aria-invalid={!!errors.org}
                      className={fieldClass}
                      placeholder="College, company or community"
                    />
                    {errors.org ? <p className="mt-1.5 text-xs text-red-400">{errors.org}</p> : null}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="p-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Work email
                    </label>
                    <input
                      id="p-email"
                      type="email"
                      value={fields.email}
                      onChange={(e) => update("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      className={fieldClass}
                      placeholder="you@organisation.com"
                    />
                    {errors.email ? <p className="mt-1.5 text-xs text-red-400">{errors.email}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="p-type" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      You are a…
                    </label>
                    <select
                      id="p-type"
                      value={fields.type}
                      onChange={(e) => update("type", e.target.value)}
                      className={fieldClass}
                    >
                      {orgTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="p-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    What do you have in mind?
                  </label>
                  <textarea
                    id="p-message"
                    rows={4}
                    value={fields.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    className={fieldClass}
                    placeholder="A campus chapter, a mystery audit in 6 cities, a speaking event…"
                  />
                  {errors.message ? (
                    <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  ) : null}
                </div>

                <button type="submit" className="btn btn-primary w-full py-3.5">
                  Request a demo / partner with us
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-center text-[11px] text-muted">
                  No payment, no commitment — this is a first conversation.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>

      <Toast
        show={toast}
        message="Request sent — we'll get back within two working days."
        onClose={() => setToast(false)}
      />
    </Section>
  );
}
