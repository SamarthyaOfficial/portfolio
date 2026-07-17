import type { Config } from "tailwindcss";

const config: Config = {
  // Only scan the source tree so the production CSS bundle stays tiny (helps Lighthouse).
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Single source of truth for the palette. These reference the RGB-channel
        // CSS variables in globals.css, so the <alpha-value> placeholder lets every
        // opacity modifier (bg-accent/10, text-muted/70, …) work. Swap the accent
        // in one place: the --color-accent line in globals.css.
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        fg: "rgb(var(--color-fg) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
      },
      fontFamily: {
        // Bound to the next/font CSS variable set in layout.tsx (self-hosted Inter).
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
