import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        portal: {
          bg: "#050505",
          border: "rgba(255,255,255,0.14)",
        },
      },
      boxShadow: {
        "portal-card": "0 18px 60px rgba(0,0,0,0.45)",
      },
      backdropBlur: {
        portal: "12px",
      },
    },
  },
};

export default config;
