import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: "#1B3A5B",
          50: "#EAF0F5",
          100: "#CBD9E5",
          200: "#9DB6CB",
          300: "#6F92B1",
          400: "#456F94",
          500: "#1B3A5B",
          600: "#173252",
          700: "#122741",
          800: "#0D1C30",
          900: "#08121F",
        },
        brown: {
          DEFAULT: "#8B5E3C",
          50: "#F5EEE6",
          100: "#E8D5C2",
          200: "#D6B693",
          300: "#C39764",
          400: "#A97B49",
          500: "#8B5E3C",
          600: "#744C30",
          700: "#5B3B25",
          800: "#432B1B",
          900: "#2B1B11",
        },
        cream: {
          DEFAULT: "#FAF8F4",
          100: "#FFFFFF",
          200: "#FAF8F4",
          300: "#F2EDE3",
          400: "#E9E1D2",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
