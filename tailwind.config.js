/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ff3131",     // Red
        secondary: "#0f0f0f",   // Black
        accent: "#22c55e",      // Green
        dark: "#111827",
      },
    },
  },
  plugins: [],
}