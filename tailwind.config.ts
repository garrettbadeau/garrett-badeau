import type { Config } from "tailwindcss";

const config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        theme: {
          ink: "#0a0a0a",
          slate: "#475569",
          gray: "#6b7280",
          line: "#d1d5db",
          paper: "#ffffff",
          card: "#ffffff",
        },
      },
    },
  },
} satisfies Config;

export default config;
