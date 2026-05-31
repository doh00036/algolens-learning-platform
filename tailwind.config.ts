import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10212c",
        mist: "#eef4f3",
        teal: "#0f766e",
        amber: "#f59e0b",
        slate: "#304456"
      },
      boxShadow: {
        card: "0 20px 60px rgba(16, 33, 44, 0.08)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(15, 118, 110, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 118, 110, 0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
