import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // <-- This line tells Tailwind to look deep into your App Router, including (customer) and (admin)
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
