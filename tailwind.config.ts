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
        // Main Warm Palette from Specification
        cream: {
          DEFAULT: "#F6F4EE", // Main Background
          soft: "#FBF9F5",
          alt: "#F0ECE3",     // Slightly deeper neutral for alternate sections
          dark: "#E8E3D8",
        },
        peach: {
          DEFAULT: "#F8EBE6", // Active / Hover Card Background
          light: "#FDF5F2",
          dark: "#F0D7CF",
        },
        charcoal: {
          DEFAULT: "#111111", // Primary Text & Headings
          dark: "#0A0A0A",
          button: "#171717",   // CTA Button (Header)
          muted: "#2C2A29",
        },
        terracotta: {
          DEFAULT: "#E06338", // Accent Orange (Lines, numbers, arrows)
          light: "#E97A53",
          dark: "#C34E27",
          subtle: "rgba(224, 99, 56, 0.12)",
        },
        neutralGrey: {
          DEFAULT: "#7A7875", // Muted Grey (Sub-labels & lines)
          light: "#9A9895",
          dark: "#5A5855",
        },
        borderWarm: {
          DEFAULT: "#E5E0D8", // Card Borders / Dividers
          light: "#EEEAE3",
          dark: "#D6D0C5",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        wide: "0.04em",
        wider: "0.08em",
        widest: "0.15em",
        editorial: "0.2em",
      },
      lineHeight: {
        editorial: "1.12",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(17, 17, 17, 0.04)",
        card: "0 10px 30px -10px rgba(17, 17, 17, 0.06)",
        hover: "0 14px 34px -8px rgba(224, 99, 56, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
