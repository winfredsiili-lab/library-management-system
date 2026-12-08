
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#edf7f0",
          100: "#d6ecdc",
          500: "#287a4b",
          600: "#20643d",
          700: "#194e32",
          800: "#123d28",
          900: "#0c2d1d",
        },
        cream: "#f8f7f2",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
