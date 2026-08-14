import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#E4E3EA",
        container: "#EDECEF",
        surface: "#FFFFFF",
        ink: "#1A1A18",
        body: "#3A3A38",
        brand: "#E01B44",
        released: "#2E6F40",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        display: [
          "var(--font-bricolage)",
          "Bricolage Grotesque",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        shell: "0 8px 32px rgba(0, 0, 0, 0.06)",
        card: "0 4px 24px rgba(0, 0, 0, 0.06)",
        "card-raised": "0 12px 40px -8px rgba(0, 0, 0, 0.12)",
        glass: "0 4px 24px rgba(0, 0, 0, 0.08)",
      },
      animation: {
        liveDot: "liveDot 1.6s ease-in-out infinite",
        // Ambient drift on the hero sphere — translateY only, no rotation.
        floatY: "floatY 7s ease-in-out infinite",
      },
      keyframes: {
        liveDot: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(46, 111, 64, 0.55)" },
          "50%": { boxShadow: "0 0 0 5px rgba(46, 111, 64, 0)" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
