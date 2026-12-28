/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ground: "#0D0F14",
        panel: "#151820",
        raised: "#1E222D",
        edge: "#2A2F3C",
        soft: "#A9AFBD",
        amber: "#FFB800",
        pass: "#4ADE9A",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
