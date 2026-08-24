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
        // Stodio Design System Palette (Swiss Minimalist Light System)
        stodio: {
          bg: "#FFFFFF",          // Crisp Pure White canvas
          card: "#FFFFFF",        // Pure White Card Background
          cardHover: "#F8F8FA",   // Soft Crisp Card Hover State
          surface: "#F4F4F6",     // Elevated Surface / subtle pill backgrounds
          border: "#E5E5E8",      // Light Borders & Dashed dividers
          borderSubtle: "#EFEFEF",// Subtle borders
          red: "#DE322D",         // Stodio Signature Crimson Red
          redHover: "#C5221E",    // Hover Red
          light: "#F7F7F8",       // Light Contrast Background
          lightCard: "#FFFFFF",   // High-contrast Light Card
          muted: "#5C5C64",       // Secondary/Muted Text (Refined high-contrast dark grey)
          subtle: "#8E8E96",      // Dim/Meta text
          white: "#0A0A0A",       // Primary Typography (Obsidian / High Contrast text on white background)
          black: "#0A0A0A",       // Deep Obsidian
          dark: "#0A0A0A",        // Deep Black
        },
        // Semantic aliases
        brand: {
          red: "#DE322D",
          dark: "#0A0A0A",
          card: "#FFFFFF",
          border: "#E5E5E8",
          muted: "#5C5C64",
          light: "#F7F7F8",
        },
      },
      fontFamily: {
        sans: ["'Suisse Intl'", "'Suisse International'", "var(--font-sans)", "Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        display: ["'Suisse Intl'", "'Suisse International'", "var(--font-sans)", "Inter", "sans-serif"],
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
        stodio: "0 20px 40px -15px rgba(0, 0, 0, 0.07)",
        glow: "0 0 30px -5px rgba(222, 50, 45, 0.2)",
        card: "0 4px 20px -4px rgba(0, 0, 0, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)",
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
