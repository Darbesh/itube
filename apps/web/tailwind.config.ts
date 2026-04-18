import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f1720",
        dune: "#f4efe4",
        ember: "#ff7a18",
        skyglass: "#8bd3ff",
        moss: "#17443b"
      },
      boxShadow: {
        panel: "0 24px 80px rgba(17, 24, 39, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
