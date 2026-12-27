import type Lenis from "lenis";

export const lenisStore: { current: Lenis | null } = { current: null };

/** Smooth-scroll to an element id (falls back to native scrolling). */
export function scrollToId(id: string, offset = -88) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisStore.current) {
    lenisStore.current.scrollTo(el, { offset, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
