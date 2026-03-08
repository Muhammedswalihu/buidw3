import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#0B0E14",
        ink: "#0F172A"
      }
    },
  },
  plugins: [],
} satisfies Config;
