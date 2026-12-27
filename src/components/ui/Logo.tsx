import { cn } from "@/lib/utils";

/** Native size of public/logo.png (artwork cut out of the brand logo, transparent background). */
export const LOGO_W = 137;
export const LOGO_H = 95;

/**
 * InteractUp logo lockup — the real brand artwork (speech bubble + wordmark).
 * The file is black artwork on transparency, so it is inverted in dark theme.
 */
export function LogoLockup({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="InteractUp"
      width={LOGO_W}
      height={LOGO_H}
      draggable={false}
      className={cn(
        "w-auto select-none transition-transform duration-500 dark:invert",
        className ?? "h-9",
      )}
    />
  );
}
