import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        soft: "rgb(var(--bg-soft) / <alpha-value>)",
        ink: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--gold) / <alpha-value>)",
          dim: "rgb(var(--gold-dim) / <alpha-value>)",
          bright: "rgb(var(--gold-bright) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "2px",
        pill: "999px",
      },
      letterSpacing: {
        label: "0.22em",
      },
      transitionTimingFunction: {
        expo: "var(--ease-out-expo)",
        spring: "var(--ease-spring)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgb(var(--gold) / 0.35), 0 24px 70px -40px rgb(var(--gold) / 0.4)",
        lift: "0 30px 80px -46px rgb(0 0 0 / 0.85)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 46s linear infinite",
        floaty: "floaty 7s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
        "spin-slow": "spin-slow 26s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
