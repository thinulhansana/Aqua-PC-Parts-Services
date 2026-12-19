import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./public/aqua-pc-parts/*.{html,js,css}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // LAYER 1: Core Colors (Raw Palettes) - mapped to new design system
        core: {
          primary: {
            50: "rgb(0, 212, 255, <alpha-value>)",
            100: "rgb(0, 212, 255, <alpha-value>)",
            200: "rgb(0, 212, 255, <alpha-value>)",
            300: "rgb(0, 212, 255, <alpha-value>)",
            400: "rgb(0, 212, 255, <alpha-value>)",
            500: "rgb(0, 212, 255, <alpha-value>)",
            600: "rgb(0, 184, 230, <alpha-value>)",
            700: "rgb(0, 156, 195, <alpha-value>)",
            800: "rgb(0, 128, 160, <alpha-value>)",
            900: "rgb(0, 100, 125, <alpha-value>)",
            1000: "rgb(0, 72, 90, <alpha-value>)",
          },
          secondary: {
            500: "rgb(0, 230, 118, <alpha-value>)",
            600: "rgb(0, 204, 102, <alpha-value>)",
          },
          accent: {
            500: "rgb(255, 179, 0, <alpha-value>)",
            600: "rgb(230, 160, 0, <alpha-value>)",
            700: "rgb(205, 142, 0, <alpha-value>)",
          },
          gray: {
            0: "rgb(255, 255, 255, <alpha-value>)",
            50: "rgb(244, 246, 250, <alpha-value>)",
            100: "rgb(238, 242, 247, <alpha-value>)",
            200: "rgb(222, 230, 240, <alpha-value>)",
            300: "rgb(203, 213, 225, <alpha-value>)",
            400: "rgb(148, 163, 184, <alpha-value>)",
            500: "rgb(100, 116, 139, <alpha-value>)",
            600: "rgb(71, 85, 105, <alpha-value>)",
            700: "rgb(51, 65, 85, <alpha-value>)",
            750: "rgb(41, 52, 72, <alpha-value>)",
            800: "rgb(30, 41, 59, <alpha-value>)",
            850: "rgb(24, 30, 54, <alpha-value>)",
            870: "rgb(24, 24, 41, <alpha-value>)",
            900: "rgb(15, 23, 42, <alpha-value>)",
            950: "rgb(2, 6, 23, <alpha-value>)",
            1000: "rgb(5, 8, 15, <alpha-value>)",
          },
        },
        // LAYER 2: Color System (Semantic) - mapped to new design system
        surface: {
          primary: "var(--color-surface)",
          secondary: "var(--color-deep)",
          tertiary: "var(--color-deep-elevated)",
          container: "var(--color-surface)",
          "container-high": "var(--color-surface-hover)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          hover: "var(--color-border-strong)",
          focus: "var(--color-cyan)",
          error: "var(--color-error)",
          success: "var(--color-emerald)",
        },
        action: {
          primary: {
            DEFAULT: "var(--color-cyan)",
            hover: "var(--color-cyan-strong)",
            active: "var(--color-cyan)",
            disabled: "rgba(0, 212, 255, 0.3)",
          },
          secondary: {
            DEFAULT: "var(--color-surface)",
            hover: "var(--color-surface-hover)",
            active: "var(--color-deep)",
            disabled: "var(--color-border)",
          },
          accent: {
            DEFAULT: "var(--color-amber)",
            hover: "var(--color-amber-strong)",
            active: "var(--color-amber)",
          },
        },
        text: {
          primary: "var(--color-text)",
          secondary: "var(--color-text-muted)",
          tertiary: "var(--color-text-dim)",
          disabled: "var(--color-text-dim)",
          inverse: "var(--color-text-inverse)",
        },
        icon: {
          primary: "var(--color-cyan)",
          secondary: "var(--color-text-muted)",
        },
        background: "var(--color-abyss)",
        "on-background": "var(--color-text)",
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "gradient-hero-text": "linear-gradient(90deg, var(--color-cyan) 0%, var(--color-emerald) 100%)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
        spring: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "orb-drift": "orbDrift 20s ease-in-out infinite",
        "orb-drift-delay": "orbDrift 25s ease-in-out infinite reverse",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "pulse-ring": "pulseRing 2s infinite",
        "spin-beam": "spinBeam 4s linear infinite",
        "wave-dash": "waveDash 2s linear infinite",
        "scan-line": "scanLine 4.5s ease-in-out infinite",
        "ticker": "ticker 30s linear infinite",
      },
      keyframes: {
        orbDrift: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(30px, -30px) rotate(120deg)" },
          "66%": { transform: "translate(-20px, 20px) rotate(240deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(20px, -20px)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(0, 230, 118, 0.65)" },
          "70%": { boxShadow: "0 0 0 7px rgba(0, 230, 118, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0, 230, 118, 0)" },
        },
        spinBeam: {
          to: { transform: "rotate(360deg)" },
        },
        waveDash: {
          to: { strokeDashoffset: "-240" },
        },
        scanLine: {
          "0%": { top: "-4%", opacity: "0" },
          "12%": { opacity: "0.9" },
          "88%": { opacity: "0.9" },
          "100%": { top: "102%", opacity: "0" },
        },
        ticker: {
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;