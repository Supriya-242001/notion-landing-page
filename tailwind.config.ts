import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // ✅ enable class-based dark mode
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}", // includes Pages Router
  ],
  theme: {
    extend: {
      /* 🔹 Custom Brand Colors */
      colors: {
        brand: {
          50:  "#f5f7ff",
          100: "#e9edff",
          200: "#c9d4ff",
          300: "#a8bbff",
          400: "#7b98ff",
          500: "#4d76ff",
          600: "#3159db",
          700: "#2544a8",
          800: "#1b3278",
          900: "#12224f",
        },
      },

      /* 🔹 Backgrounds */
      backgroundImage: {
        "hero-grid": "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0)",
        "hero-gradient": "linear-gradient(120deg, rgba(77,118,255,0.25), rgba(77,118,255,0.05))",
      },

      /* 🔹 Animations */
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-5px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
