/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#7A1E1E",
          dark: "#5E1414",
          light: "#9C2C2C",
        },
        gold: {
          DEFAULT: "#D4A437",
          light: "#E6C36B",
          dark: "#B3852A",
        },
        cream: "#FFF8EC",
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(122, 30, 30, 0.08)",
        card: "0 4px 20px rgba(0,0,0,0.06)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212,164,55,0.55)" },
          "50%": { boxShadow: "0 0 0 8px rgba(212,164,55,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        pulseGlow: "pulseGlow 2.2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        floatSlow: "floatSlow 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
