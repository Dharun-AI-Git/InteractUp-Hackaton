"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  external?: boolean;
  ariaLabel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  strength = 0.28,
  external = false,
  ariaLabel,
  type = "button",
  disabled,
}: MagneticProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.35 });

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const shared = {
    ref: ref as never,
    onPointerMove: onMove,
    onPointerLeave: reset,
    style: { x: reduced ? 0 : sx, y: reduced ? 0 : sy },
    className: cn("btn", className),
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...shared}
        href={href}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...shared} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </motion.button>
  );
}
