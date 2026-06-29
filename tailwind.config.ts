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
        primary: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#E8630A",
          600: "#C4572A",
          700: "#9A3412",
          800: "#7C2D12",
          900: "#431407",
        },
        sage: {
          50: "#F0F4F0",
          100: "#DCE5DC",
          200: "#B8CBB8",
          300: "#8FAF8F",
          400: "#6B936B",
          500: "#5C7C5E",
          600: "#4A634B",
          700: "#384A39",
          800: "#263126",
          900: "#131913",
        },
        cream: {
          50: "#FFFBF5",
          100: "#FFF5E8",
          200: "#FFECD1",
          300: "#FFE0B5",
          400: "#FFD699",
        },
        terracotta: {
          50: "#FDF2F0",
          100: "#FAE0DC",
          200: "#F5C1B9",
          300: "#EFA296",
          400: "#E88373",
          500: "#C4572A",
          600: "#9D4622",
          700: "#76341A",
          800: "#4F2311",
          900: "#271109",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        neo: "6px 6px 12px #d4d4d4, -6px -6px 12px #ffffff",
        "neo-inset": "inset 4px 4px 8px #d4d4d4, inset -4px -4px 8px #ffffff",
      },
    },
  },
  plugins: [],
};

export default config;
