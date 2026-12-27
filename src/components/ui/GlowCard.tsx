"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePointerGlow } from "@/lib/hooks";

export function GlowCard({
  children,
  className,
  glowColor = "124 92 255",
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const ref = usePointerGlow<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("card group relative overflow-hidden transition-colors", className)}
      style={{ ["--glow" as string]: glowColor }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--glow) / 0.18), transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--glow) / 0.55), transparent 60%)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
