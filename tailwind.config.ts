import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211c",
        forest: "#24463a",
        moss: "#6f8f72",
        clay: "#ba7055",
        shell: "#f7f3ee",
        line: "#ded8ce"
      },
      boxShadow: {
        soft: "0 18px 40px rgba(23, 33, 28, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
