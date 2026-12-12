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
        'invest-dark': '#071A16',
        'invest-secondary': '#0B3027',
        'invest-emerald': '#00D68F',
        'invest-turquoise': '#5CE1C6',
        'invest-light': '#F4FAF8',
        'invest-gray': '#8A9B96',
      },
    },
  },
  plugins: [],
};
export default config;
