/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Melete brand tokens: use these instead of hex codes
        brand: {
          DEFAULT: "#0E6B54",
          dark: "#0A4F3F",
          light: "#4AB88F",
          soft: "#E6F4EF",
          mist: "#F3FAF7",
          /** The one page background used on every page */
          page: "#E5F5EF",
        },
        ink: "#12241F",
      },
      borderRadius: {
        lg: "0.75rem",
        md: "10px",
        sm: "8px",
      },
    },
  },
  plugins: [],
};

module.exports = config;
