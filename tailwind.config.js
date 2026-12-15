/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        stylish: ["Poppins", "sans-serif"],
        display: ["Outfit", "Poppins", "sans-serif"],
        robo: ["Roboto", "sans-serif"],
      },
      colors: {
        blue: "#27508C",
        ash: "#63636499",
        cinema: {
          bg: "#06080f",
          surface: "#0d1220",
          amber: "#f59e0b",
          coral: "#f97316",
          cyan: "#06b6d4",
        },
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "50%": { transform: "translateY(-14px) scale(1.04)" },
        },
        fadeSlideUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        kenBurns: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(245, 158, 11, 0.55)" },
          "70%": { transform: "scale(1)", boxShadow: "0 0 0 12px rgba(245, 158, 11, 0)" },
          "100%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(245, 158, 11, 0)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "fade-up": "fadeSlideUp 0.55s ease-out both",
        "ken-burns": "kenBurns 24s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "pulse-ring": "pulseRing 2.2s infinite",
      },
    },
  },
  plugins: [],
};