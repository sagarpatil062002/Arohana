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
        sans: [
          '"Circular"',
          '"Circular Std"',
          '"Poppins"',
          '"Outfit"',
          "var(--font-poppins)",
          "var(--font-outfit)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        display: [
          '"Circular"',
          '"Circular Std"',
          '"Poppins"',
          '"Outfit"',
          "var(--font-poppins)",
          "var(--font-outfit)",
          "sans-serif",
        ],
        poppins: ["var(--font-poppins)", '"Poppins"', "sans-serif"],
        outfit: ["var(--font-outfit)", '"Outfit"', "sans-serif"],
        circular: ['"Circular"', '"Circular Std"', "sans-serif"],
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
        marquee: "marquee 70s linear infinite",
        "marquee-slow": "marquee 70s linear infinite",
        "marquee-fast": "marquee 45s linear infinite",
        spinSlow: "spin 64s linear infinite",
        pulseSubtle: "pulse 12s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        fadeIn: "fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        slideUp: "slideUp 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "floatIdle 6s ease-in-out infinite",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
        smooth: "cubic-bezier(0.25, 1, 0.5, 1)",
        outBack: "cubic-bezier(0.34, 1.3, 0.64, 1)",
        antigravity: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "900": "900ms",
        "1000": "1000ms",
        "1200": "1200ms",
        "1400": "1400ms",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(60px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatIdle: {
          "0%, 100%": { transform: "translateY(-6px)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
      maxWidth: {
        'headline': '24ch',
        'headline-tight': '18ch',
        'reading': '65ch',
        'container-site': '80rem',
      },
    },
  },
  plugins: [],
};

export default config;
