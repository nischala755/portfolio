import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Arial", "Helvetica", "system-ui", "sans-serif"] },
      colors: {
        canvas: "#f3f2ed",
        panel: "#fffefa",
        line: "#d9d8d0",
        ink: "#20221e",
        muted: "#666960",
        accent: "#526e16"
      },
      boxShadow: { glow: "0 16px 60px rgba(72, 91, 115, .12)" }
    },
  },
  plugins: [],
};

export default config;
