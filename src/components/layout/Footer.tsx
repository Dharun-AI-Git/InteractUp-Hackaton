import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, site, socials } from "@/data/site";
import { LogoLockup } from "@/components/ui/Logo";
import { whatWeDo } from "@/data/whatWeDo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line/10 pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-gold/15 via-gold-bright/10 to-transparent blur-[120px]"
      />
      <div className="container-x relative">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <LogoLockup className="h-12" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A 100% free, national-level youth community for public speaking, leadership and
              real-world execution.
            </p>
            <p className="mt-4 text-xs text-muted">
              {site.hq} · Founded {site.founded}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink/80 transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/events" className="text-ink/80 transition-colors hover:text-ink">
                  All events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Programmes
            </h3>
            <ul className="space-y-3 text-sm">
              {whatWeDo.map((p) => (
                <li key={p.id}>
                  <Link
                    href="/#programmes"
                    className="text-ink/80 transition-colors hover:text-gold-bright"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink/80 transition-colors hover:text-ink"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line/10 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} InteractUp Foundation. Community-run and always free.</p>
          <p>
            Redesigned for the <span className="text-ink/80">InteractUp National Hackathon</span> ·
            Round 1
          </p>
        </div>
      </div>
    </footer>
  );
}
