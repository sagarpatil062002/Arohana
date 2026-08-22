import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stodio Design System Palette
        stodio: {
          bg: "#0A0A0A",          // Pitch Obsidian canvas
          card: "#141414",        // Dark Card Background
          cardHover: "#1C1C1C",   // Card Hover State
          surface: "#181818",     // Elevated Surface
          border: "#232323",      // Dark Borders & Dashed dividers
          borderSubtle: "#1C1C1C",// Subtle borders
          red: "#DE322D",         // Stodio Signature Crimson Red
          redHover: "#E8443F",    // Hover Red
          light: "#F3F3F3",       // Light Contrast Background
          lightCard: "#FFFFFF",   // High-contrast Light Card
          muted: "#9D9D9D",       // Secondary/Muted Text
          subtle: "#5D5D5D",      // Dim text
          white: "#FFFFFF",       // Crisp Pure White
        },
        // Semantic aliases
        brand: {
          red: "#DE322D",
          dark: "#0A0A0A",
          card: "#141414",
          border: "#232323",
          muted: "#9D9D9D",
          light: "#F3F3F3",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        display: ["var(--font-sans)", "Inter", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.045em",
        tight: "-0.033em",
        normal: "0em",
        wide: "0.04em",
        wider: "0.08em",
        widest: "0.15em",
        mono: "0.06em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        "pill": "2.75rem", // 44px
      },
      boxShadow: {
        stodio: "0 20px 40px -15px rgba(0, 0, 0, 0.7)",
        glow: "0 0 30px -5px rgba(222, 50, 45, 0.25)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "marquee-fast": "marquee 20s linear infinite",
        spinSlow: "spin 12s linear infinite",
        pulseSubtle: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
