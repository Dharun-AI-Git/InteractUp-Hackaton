"use client";

import { useEffect, useState, type ReactNode } from "react";
import { supportsWebGL, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Renders the 3D child only when WebGL exists and motion is allowed;
 * otherwise shows the static fallback. The fallback also renders during the
 * first paint so there is never an empty gap.
 */
export function SceneGate({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const [ok, setOk] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setOk(supportsWebGL());
  }, []);

  if (!ok || reduced) return <>{fallback}</>;
  return <>{children}</>;
}
