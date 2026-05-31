import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#070707",
        ink: "#101010",
        bone: "#f7f2e8",
        brass: "#d6b66f",
        plasma: "#e45a9b",
        specter: "#39d0c0",
        ember: "#f07045"
      },
      boxShadow: {
        glow: "0 24px 90px rgba(214,182,111,0.18)"
      }
    }
  },
  plugins: []
};

export default config;
