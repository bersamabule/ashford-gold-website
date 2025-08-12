import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "ag-black": "var(--ag-black)",
        "ag-ink": "var(--ag-ink)",
        "ag-gold": "var(--ag-gold)",
        "ag-ivory": "var(--ag-ivory)",
        "ag-slate": "var(--ag-slate)",
        "ag-signal": "var(--ag-signal)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        "2xl": "1rem",
      }
    },
  },
  plugins: [],
};
export default config;
