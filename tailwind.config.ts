import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFF5F8",
        neon: "#FF2A85",
        chicle: "#FF73A1",
        pastel: "#FFB8D1",
        mandarina: "#FFA52C",
        crema: "#FFF0C2",
        ink: "#3A1030",
        taupe: "#7A4A68",
        oxblood: "#C2116B",
        line: "#FFB8D1",
      },
      fontFamily: {
        display: ["Cherry Bomb One", "cursive"],
        sans: ["Figtree", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
