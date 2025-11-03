/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
    fontFamily: {
        garamondRegular: ['"apple_garamondregular"', 'serif'],
        passion: ['"passion_oneregular"', 'sans-serif'],
    },
  },
  plugins: [],
}