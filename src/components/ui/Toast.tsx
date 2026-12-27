"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";

export function Toast({
  show,
  message,
  tone = "success",
  onClose,
}: {
  show: boolean;
  message: string;
  tone?: "success" | "error";
  onClose?: () => void;
}) {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 z-[300] flex -translate-x-1/2 items-center gap-3 rounded-full border border-line/15 bg-soft px-5 py-3 text-sm shadow-lift backdrop-blur-xl"
        >
          <span
            className={
              tone === "success"
                ? "grid h-6 w-6 place-items-center rounded-full bg-emerald-400/20 text-emerald-400"
                : "grid h-6 w-6 place-items-center rounded-full bg-red-400/20 text-red-400"
            }
          >
            <Check className="h-3.5 w-3.5" />
          </span>
          <span className="text-ink">{message}</span>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="ml-1 rounded-full p-1 text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
