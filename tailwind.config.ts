import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#F8F8F6",
          100: "#F0F0EB",
          200: "#E5E4DD",
          300: "#D4D2C8",
          400: "#C4C1B5",
          500: "#8B9B88",
          600: "#6B7D68",
          700: "#5A6B57",
          800: "#475042",
          900: "#2C3428",
        },
        accent: {
          50: "#FEF8F0",
          100: "#FAF2E5",
          200: "#F5E5D0",
          300: "#E8D2B0",
          400: "#D4B896",
          500: "#C9A87A",
          600: "#B8975A",
          700: "#996633",
          800: "#7A5226",
          900: "#5C3E1A",
        },
        neutral: {
          cream: "#FAF7F2",
          beige: "#F5F1E8",
          gray: "#A0A0A0",
          dark: "#1A1A1A",
        },
      },
      semantic: {
        primary: "var(--brand-primary)",
        accent: "var(--brand-accent)",
        cream: "var(--color-neutral-cream)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-in-out",
        "slide-up": "slideUp 0.8s ease-out",
        "slide-in": "slideIn 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
