import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./utils/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#D10A0A",
          dark: "#171717",
          muted: "var(--text-muted)",
          line: "var(--border-muted)",
          soft: "var(--surface-subtle)"
        }
      },
      boxShadow: {
        auth: "0 22px 58px rgba(0,0,0,0.08)",
        signin: "0 30px 100px rgba(17,17,17,0.10)",
        card: "0 8px 24px rgba(0,0,0,0.06)"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;
