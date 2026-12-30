
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        acid: "rgb(var(--acid) / <alpha-value>)",
        night: "rgb(var(--night) / <alpha-value>)",
        white: "rgb(var(--foreground) / <alpha-value>)",
        black: "rgb(var(--surface) / <alpha-value>)",
      },

      fontFamily: {
        mono: [
          "var(--font-geist-mono)",
          "monospace",
        ],
      },
    },
  },

  plugins: [],
};

export default config;
