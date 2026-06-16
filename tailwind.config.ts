import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-reactive base colors (driven by CSS variables, toggled via .light class)
        canvas: "rgb(var(--bg) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",

        // Brand palette — derived from the LK logo (violet mark + slate ink)
        brand: {
          50: "#F1EEFE",
          100: "#E4DEFE",
          200: "#C9BEFD",
          300: "#A78BFA",
          400: "#8B5CF6",
          500: "#5D2BFD",
          600: "#4C1FE0",
          700: "#3D17B8",
          800: "#2E1190",
          900: "#1F0B66",
        },
        ink: {
          DEFAULT: "#0F172A",
          light: "#FFFFFF",
        },
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#020617",
        },
      },
      fontFamily: {
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 1px 6px -1px rgba(15, 23, 42, 0.06)",
        "card-hover": "0 4px 16px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -2px rgba(15, 23, 42, 0.06)",
        glow: "0 0 0 1px rgba(93, 43, 253, 0.08), 0 8px 30px -8px rgba(93, 43, 253, 0.25)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "float-orb-a": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(30px, -40px) scale(1.1)" },
        },
        "float-orb-b": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "50%": { transform: "translate(-25px, 35px) scale(1.08)" },
        },
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        "float-orb-a": "float-orb-a 9s ease-in-out infinite",
        "float-orb-b": "float-orb-b 11s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
