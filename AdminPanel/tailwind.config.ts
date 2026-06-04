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
        bg: {
          base: "#0f0f0f",
          content: "#141414",
          card: "#1a1a1a",
          hover: "#1f1f1f",
        },
        border: {
          DEFAULT: "#2a2a2a",
          subtle: "#1f1f1f",
        },
        text: {
          primary: "#ffffff",
          secondary: "#888888",
          tertiary: "#555555",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
