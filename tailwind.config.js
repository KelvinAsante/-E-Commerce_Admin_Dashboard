/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5B3FFF",
        secondary: "#6C5CE7",
        accent: "#00B4D8",
        success: "#00D4AA",
        warning: "#FFA500",
        danger: "#FF6B6B",
        light: "#F5F7FA",
        dark: "#1A1F2E",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
