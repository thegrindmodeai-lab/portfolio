/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        academic: {
          50: "#f5f8fb",
          100: "#e9f0f8",
          200: "#cfe1f0",
          300: "#b4d1e7",
          400: "#7fb1dd",
          500: "#2b6fb8", // main accent (blue)
          600: "#245f9f",
          700: "#1d4d7f",
          800: "#16365a",
          900: "#0e2136",
        },
        muted: "#6b7280"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        serif: ["Merriweather", "Georgia", "serif"],
      },
      maxWidth: {
        'content': '980px'
      }
    },
  },
  plugins: [],
};
