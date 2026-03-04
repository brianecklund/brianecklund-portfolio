import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        "display": ["clamp(2.25rem, 4.5vw, 4.25rem)", { lineHeight: "1.05" }],
      },
    },
  },
  plugins: [],
} satisfies Config;
