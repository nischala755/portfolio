import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"] },
      colors: {
        canvas: "#f5f2ec",
        panel: "#fffdf9",
        line: "#ded8ce",
        ink: "#201f1b",
        muted: "#6e6960",
        accent: "#285c9c"
      },
      boxShadow: { glow: "0 16px 60px rgba(72, 91, 115, .12)" }
    },
  },
  plugins: [],
};

export default config;
