import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef1f5",
          100: "#dde2ea",
          200: "#b7c1d2",
          300: "#91a0ba",
          400: "#6b7fa1",
          500: "#4D5F7F",
          600: "#414f6c",
          700: "#353f59",
          800: "#293046",
          900: "#1d2233",
          950: "#11141d",
        },
        secondary: {
          50: "#fbfbfa",
          100: "#f4f5f4",
          200: "#e7e8e6",
          300: "#D6D8D5",
          400: "#bdc0bc",
          500: "#a3a7a1",
          600: "#83877f",
        },
        accent: {
          50: "#f1eff3",
          100: "#e3dfe8",
          200: "#c2b9cc",
          300: "#a195ad",
          400: "#8d8298",
          500: "#787186",
          600: "#655e73",
          700: "#524c5e",
          800: "#3f3a48",
          900: "#2c2933",
        },
        wood: {
          DEFAULT: "#A87C5E",
          dark: "#6F5440",
        },
        // ── Dark mode ke liye pure black/white shades ──
        dark: {
          bg: "#000000",
          surface: "#0a0a0a",
          card: "#111111",
          border: "#1f1f1f",
          muted: "#2a2a2a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      boxShadow: {
        card: "0 4px 20px -4px rgba(41,48,70,0.12)",
        "card-dark": "0 4px 24px -4px rgba(0,0,0,0.5)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;