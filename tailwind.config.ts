import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1A2B4D",
          50: "#F0F2F7",
          100: "#DCE2EE",
          800: "#243B5F",
          900: "#1A2B4D",
        },
        gold: {
          DEFAULT: "#B8941F",
          light: "#D4AF37",
          dark: "#8B6914",
          subtle: "#F9F5E7",
        },
        neutral: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
        surface: "#FFFFFF",
        page: "#F5F6F8",
      },
      fontFamily: {
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px 0 rgba(26, 43, 77, 0.04)",
        card: "0 2px 8px 0 rgba(26, 43, 77, 0.04)",
        premium: "0 8px 32px 0 rgba(26, 43, 77, 0.06)",
      },
      maxWidth: {
        "6xl": "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
