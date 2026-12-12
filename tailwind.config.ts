import type { Config } from "tailwindcss";

// Visual identity sampled from the official Build an AI game icon (512x512):
// a black/steel rig with amber-orange fan glow, a violet case fan and a green LED.
// We keep the template's Tailwind color *class names* (arcane/relic/volt/ember)
// but remap their values to this game's palette — zero old-site color residue.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // arcane = case-fan violet. Brand primary.
        arcane: {
          50: "#faf5ff", 100: "#f3e8ff", 200: "#e9d5ff", 300: "#d8b4fe",
          400: "#c084fc", 500: "#a855f7", 600: "#9333ea", 700: "#7e22ce",
          800: "#6b21a8", 900: "#581c87", 950: "#3b0764",
        },
        // relic = amber fan glow. CTA accent.
        relic: {
          50: "#fffbeb", 100: "#fef3c7", 200: "#fde68a", 300: "#fcd34d",
          400: "#fbbf24", 500: "#f59e0b", 600: "#d97706", 700: "#b45309",
          800: "#92400e", 900: "#78350f",
        },
        // volt = status LED green. Secondary accent.
        volt: {
          50: "#f0fdf4", 100: "#dcfce7", 200: "#bbf7d0", 300: "#86efac",
          400: "#4ade80", 500: "#22c55e", 600: "#16a34a", 700: "#15803d",
          800: "#166534", 900: "#14532d",
        },
        // ember = power-trip red / heat warning.
        ember: {
          50: "#fef2f2", 100: "#fee2e2", 200: "#fecaca", 300: "#fca5a5",
          400: "#f87171", 500: "#ef4444", 600: "#dc2626", 700: "#b91c1c",
          800: "#991b1b", 900: "#7f1d1d",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "Segoe UI", "system-ui", "-apple-system", "sans-serif"],
        pixel: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        relic: "0 0 0 2px #f59e0b, 0 6px 20px -6px rgba(245,158,11,.55)",
        arcane: "0 8px 30px -10px rgba(168,85,247,.55)",
      },
    },
  },
  plugins: [],
};
export default config;
