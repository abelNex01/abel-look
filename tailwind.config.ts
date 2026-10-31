/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111110",
        paper: "#FAFAF8",
        sand: "#F5F3EF",
        stone: "#E9E5DD",
        muted: "#6F6A62",
      },
      fontFamily: {
        serif: ['"Aquilaf"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        aquilaf: ['"Aquilaf"', "serif"],
        inter: ['"Inter"', "sans-serif"],
      },
      letterSpacing: {
        micro: "0.22em",
        wide: "0.32em",
        widest: "0.42em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pageIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        menuIn: {
          from: { opacity: "0", transform: "translateY(-12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        modalIn: {
          from: { opacity: "0", transform: "translateY(16px) scale(0.985)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "page-in": "pageIn 0.7s ease both",
        "menu-in": "menuIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "modal-in": "modalIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1560px" },
    },
  },
  plugins: [],
};
