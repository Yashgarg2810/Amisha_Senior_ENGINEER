import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        canvas: "#F7F7F7",
        surface: "#FAFAFA",
        ink: "#111111",
        muted: "#666666",
        subtle: "#8A8A8A",
        hairline: "#E2E2E2",
        hairlineDark: "#D0D0D0",
      },
    },
  },
  plugins: [],
};

export default config;
