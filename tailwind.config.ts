import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        washi: "var(--color-washi)",
        linen: "var(--color-linen)",
        sumi: "var(--color-sumi)",
        stone: "var(--color-stone)",
        travertine: "var(--color-travertine)",
        champagne: "var(--color-champagne)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        atelier: "2px",
        vessel: "4px",
      },
      letterSpacing: {
        micro: "0.18em",
        wordmark: "0.28em",
      },
      transitionDuration: {
        atelier: "300ms",
      },
    },
  },
  plugins: [],
};

export default config;
