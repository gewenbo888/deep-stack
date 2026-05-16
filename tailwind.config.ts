import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05060a",
        deepblue: {
          50: "#dbe6ff",
          100: "#a9bfff",
          200: "#7796f6",
          300: "#4d72de",
          400: "#3358be",
          500: "#1d3f9c",
          600: "#152d77",
          700: "#0e1f55",
          800: "#091339",
          900: "#040a20",
        },
        silver: {
          100: "#f5f7fb",
          200: "#dde2ee",
          300: "#aab2c4",
          400: "#727a8e",
          500: "#4a5266",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Cinzel", "serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        han: ["var(--font-han)", "Noto Serif SC", "serif"],
      },
      letterSpacing: {
        widerer: "0.18em",
        widestest: "0.32em",
      },
      backgroundImage: {
        "deep-radial":
          "radial-gradient(ellipse at center, rgba(45,67,140,0.22) 0%, rgba(5,6,10,0.0) 60%)",
        "silver-glow":
          "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
