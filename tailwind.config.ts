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
        // Finland Experience brand palette (homepage redesign 2026-12-30):
        // navy #123361, light blue #EAF2FA, sun yellow via gold, ink #17263C.
        brand: {
          50: "#EAF2FA",
          100: "#D6E6F5",
          200: "#B3CFEA",
          300: "#84AEDB",
          400: "#5588C4",
          500: "#3366A6",
          600: "#1F4E8C",
          700: "#173F73",
          800: "#123361",
          900: "#0E2A52",
          950: "#17263C",
        },
        navy: "#123361",
        skysoft: "#EAF2FA",
        sun: "#FFBF35",
        ink: "#17263C",
        ice: {
          50: "#f2f8f7",
          100: "#e0efec",
          200: "#c4dfda",
          300: "#9cc8c0",
          400: "#6eaca1",
          500: "#4f9186",
        },
        gold: {
          300: "#f9d66b",
          400: "#FFBF35",
          500: "#e8b84a",
          600: "#c9972f",
          700: "#a97b21",
        },
        sand: {
          50: "#fbfaf6",
          100: "#f3efe4",
          200: "#e7dfcf",
          300: "#d8ccb7",
        },
        snow: "#fbfaf7",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg,#17263C 0%,#123361 52%,#3366A6 100%)",
        "card-gradient":
          "linear-gradient(180deg,transparent 0%,rgba(23,38,60,.86) 100%)",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(18,51,97,.08)",
        card: "0 10px 40px -10px rgba(18,51,97,.16)",
        glow: "0 0 40px rgba(232,184,74,.22)",
      },
    },
  },
};

export default config;
