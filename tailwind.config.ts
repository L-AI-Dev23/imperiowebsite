import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0b0a09",
          soft: "#151210",
          charcoal: "#1e1a17",
        },
        gold: {
          dim: "#8a713f",
          DEFAULT: "#c9a15d",
          bright: "#e8c77e",
        },
        bone: {
          DEFAULT: "#f2ead9",
          dim: "#cfc3a9",
        },
        line: "rgba(201,161,93,0.22)",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,161,93,0.10), transparent 60%)",
      },
      boxShadow: {
        gold: "0 0 40px rgba(201,161,93,0.25)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 1s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
