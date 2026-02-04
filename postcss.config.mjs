import tailwindcss from "tailwindcss";
import tailwindcssPostcss from "@tailwindcss/postcss";

export default {
  plugins: {
    tailwindcss: {},
    "@tailwindcss/postcss": tailwindcssPostcss,
    autoprefixer: {}
  }
};
