import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17251f",
        muted: "#718078",
        paper: "#f6f8f5",
        line: "#e6ebe6",
        forest: "#1f6a4a",
        mint: "#e7f2eb"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(25, 50, 36, 0.05)"
      }
    }
  },
  plugins: []
};

export default config;
