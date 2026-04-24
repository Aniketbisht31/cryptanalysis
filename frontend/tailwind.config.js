/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#050505",
          dark: "#0a0a0a",
          gold: "#d4af37",
          blue: "#00f2ff",
          red: "#ff003c",
        }
      }
    },
  },
  plugins: [],
}
