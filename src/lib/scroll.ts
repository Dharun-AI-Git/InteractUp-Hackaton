/**
 * Shared scroll-progress channels written by scroll listeners / ScrollTrigger
 * and read inside useFrame loops (no React re-renders on scroll).
 * Values are normalised 0 → 1.
 */
export const journeyScroll = { current: 0 };
