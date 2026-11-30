import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "rgb(var(--gv-ink-950, 6 8 15) / <alpha-value>)",
          900: "rgb(var(--gv-ink-900, 10 14 26) / <alpha-value>)",
          800: "rgb(var(--gv-ink-800, 17 23 38) / <alpha-value>)",
          700: "rgb(var(--gv-ink-700, 27 34 54) / <alpha-value>)",
        },
        brand: {
          400: "#5eead4",
          500: "#2dd4bf",
          600: "#14b8a6",
        },
        accent: {
          400: "#818cf8",
          500: "#6366f1",
        },
      },
      textColor: {
        white: "rgb(var(--gv-fg, 255 255 255) / <alpha-value>)",
        ink: { 950: "#06080f", 900: "#0a0e1a" },
        slate: { 200: "rgb(var(--gv-slate-200, 226 232 240) / <alpha-value>)", 300: "rgb(var(--gv-slate-300, 203 213 225) / <alpha-value>)", 400: "rgb(var(--gv-slate-400, 148 163 184) / <alpha-value>)", 500: "rgb(var(--gv-slate-500, 100 116 139) / <alpha-value>)", 600: "rgb(var(--gv-slate-600, 71 85 105) / <alpha-value>)" },
        brand: { 200: "rgb(var(--gv-brand-200, 153 246 228) / <alpha-value>)", 300: "rgb(var(--gv-brand-300, 94 234 212) / <alpha-value>)", 400: "rgb(var(--gv-brand-400, 94 234 212) / <alpha-value>)" },
        amber: { 200: "rgb(var(--gv-amber-200, 253 230 138) / <alpha-value>)", 300: "rgb(var(--gv-amber-300, 252 211 77) / <alpha-value>)", 400: "rgb(var(--gv-amber-400, 251 191 36) / <alpha-value>)" },
        emerald: { 100: "rgb(var(--gv-emerald-100, 209 250 229) / <alpha-value>)", 200: "rgb(var(--gv-emerald-200, 167 243 208) / <alpha-value>)", 300: "rgb(var(--gv-emerald-300, 110 231 183) / <alpha-value>)" },
        teal: { 200: "rgb(var(--gv-teal-200, 153 246 228) / <alpha-value>)" },
        sky: { 200: "rgb(var(--gv-sky-200, 186 230 253) / <alpha-value>)", 300: "rgb(var(--gv-sky-300, 125 211 252) / <alpha-value>)" },
        red: { 400: "rgb(var(--gv-red-400, 248 113 113) / <alpha-value>)" },
      },
      borderColor: { white: "rgb(var(--gv-edge, 255 255 255) / <alpha-value>)" },
      backgroundColor: { white: "rgb(var(--gv-tint, 255 255 255) / <alpha-value>)" },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
