"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { useScrollSpy } from "@/lib/hooks";
import { lenisStore, scrollToId } from "@/lib/lenis";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LogoLockup } from "@/components/ui/Logo";

const sectionIds = navLinks.map((l) => l.id);

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(sectionIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleAnchor(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isHome) return;
    const id = href.split("#")[1];
    if (!id) return;
    e.preventDefault();
    setOpen(false);
    // let the drawer close before scrolling
    window.setTimeout(() => scrollToId(id), open ? 260 : 0);
  }

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-gradient-to-r from-gold via-gold-bright to-gold-dim"
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[110] transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="container-x">
          <nav
            aria-label="Primary"
            className={cn(
              "flex items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500",
              scrolled ? "glass-strong shadow-lift" : "border border-transparent",
            )}
          >
            <Link
              href="/"
              aria-label="InteractUp home"
              className="group flex items-center gap-2.5"
              onClick={() => setOpen(false)}
            >
              <LogoLockup className="h-10 transition-transform duration-500 group-hover:scale-[1.05]" />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const isActive = isHome && active === link.id;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleAnchor(e, link.href)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute bottom-1 left-3.5 right-3.5 h-px bg-gold-bright"
                          transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        />
                      ) : null}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <div className="hidden sm:block">
                <MagneticButton
                  href={site.whatsapp}
                  external
                  className="btn-ghost px-4 py-2 text-[13px]"
                  ariaLabel="Join the InteractUp WhatsApp community"
                >
                  Join free
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-full border border-line/15 bg-line/5 lg:hidden"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              className="fixed inset-0 z-[105] bg-black/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="glass-strong fixed inset-y-0 right-0 z-[115] flex w-[min(88vw,360px)] flex-col gap-2 p-6 pt-24 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="block border-b border-line/10 py-4 font-display text-2xl font-normal tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold mt-6"
                onClick={() => setOpen(false)}
              >
                Join the community — free
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                100% free · students, professionals, founders · 6,000+ members
              </p>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
