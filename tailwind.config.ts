import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "'Segoe UI'",
          "system-ui",
          "-apple-system",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        brand: {
          DEFAULT: "#5DB075",
          dark: "#3F9557",
          light: "#E9F5EC",
        },
        ink: {
          DEFAULT: "#3A3A3A",
          soft: "#6B6B6B",
        },
        surface: {
          DEFAULT: "#F5F6F8",
          dark: "#242B38",
        },
      },
      maxWidth: {
        content: "1280px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(31, 41, 55, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
