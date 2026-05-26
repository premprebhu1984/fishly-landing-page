import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#031827",
          900: "#062338",
          800: "#07304a",
          700: "#0b4966"
        },
        aqua: {
          500: "#20d0c4",
          400: "#5de8df",
          300: "#a8fff7"
        },
        silver: {
          100: "#f7fafc",
          200: "#e7edf2",
          300: "#c7d3dc",
          500: "#8497a5"
        }
      },
      fontFamily: {
        sans: ["Inter", "Manrope", "Segoe UI", "Arial", "sans-serif"],
        display: ["Manrope", "Inter", "Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(1, 18, 32, 0.18)",
        glow: "0 20px 70px rgba(32, 208, 196, 0.24)"
      },
      backgroundImage: {
        "ocean-radial":
          "radial-gradient(circle at 20% 20%, rgba(32,208,196,0.22), transparent 28%), linear-gradient(135deg, #031827 0%, #062338 52%, #0b4966 100%)"
      }
    }
  },
  plugins: []
};

export default config;
