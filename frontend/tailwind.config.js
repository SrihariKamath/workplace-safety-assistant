/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        navy: {
          900: "#0f2742",
          800: "#153a5f",
          700: "#1f4e79",
        },
        safety: {
          orange: "#f97316",
          yellow: "#facc15",
          red: "#dc2626",
        },
      },
    },
  },
  plugins: [],
};
