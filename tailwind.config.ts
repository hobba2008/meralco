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
          navy: "#1a2e4a",
          blue: "#0066cc",
          gold: "#c9a84c",
          light: "#f0f5fb",
        },
      },
    },
  },
  plugins: [],
};
export default config;
