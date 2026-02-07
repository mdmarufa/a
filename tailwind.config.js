/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
        display: ["'Playfair Display'", "serif"],
      },
      colors: {
        night: "#0b0b10",
        ember: "#e9b872",
        bronze: "#b17f4a",
        linen: "#f6f1ea",
      },
      boxShadow: {
        glow: "0 0 40px rgba(233, 184, 114, 0.2)",
      },
    },
  },
  plugins: [],
};
