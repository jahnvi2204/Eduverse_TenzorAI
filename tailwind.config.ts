import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        card: "var(--card)",
        accent: "var(--accent)",
        ring: "var(--ring)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 18px 50px -12px rgb(15 23 42 / 0.18)",
        "card-rise": "0 22px 50px -12px rgb(0 0 0 / 0.35)",
      },
      backgroundImage: {
        "hero-aurora":
          "radial-gradient(ellipse 120% 80% at 50% -30%, rgb(56 189 248 / 0.12), transparent 55%), radial-gradient(ellipse 60% 100% at 15% 20%, rgb(147 197 253 / 0.08), transparent 50%), radial-gradient(ellipse 55% 100% at 85% 30%, rgb(125 211 252 / 0.06), transparent 45%), linear-gradient(180deg, #0b1020 0%, #060a14 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
