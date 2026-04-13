/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#64748b",
        card: "#ffffff",
        background: "#f8fafc",
        foreground: "#0f172a",
        border: "#e2e8f0",
      }
    },
  },
  plugins: [],
}
