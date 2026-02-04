import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#800020"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)",
        "soft-dark": "0 18px 45px rgba(0, 0, 0, 0.6)"
      },
      transitionProperty: {
        theme:
          "background-color, border-color, color, fill, stroke, box-shadow, transform"
      }
    }
  },
  plugins: []
};

export default config;
