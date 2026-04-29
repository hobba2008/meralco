import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    "#1a2e4a",
          "navy-dark": "#111f33",
          blue:    "#0066cc",
          "blue-light": "#e8f0fb",
          gold:    "#c9a84c",
          "gold-light": "#fdf6e3",
          red:     "#c0392b",
          light:   "#f4f7fc",
          border:  "#dde4ef",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px 0 rgba(26,46,74,0.08)",
        "card-hover": "0 6px 24px 0 rgba(26,46,74,0.14)",
      },
    },
  },
  plugins: [],
};
export default config;
