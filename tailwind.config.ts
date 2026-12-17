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
        // LAYER 1: Core Colors (Raw Palettes)
        core: {
          primary: {
            50: "rgb(var(--core-primary-50) / <alpha-value>)",
            100: "rgb(var(--core-primary-100) / <alpha-value>)",
            200: "rgb(var(--core-primary-200) / <alpha-value>)",
            300: "rgb(var(--core-primary-300) / <alpha-value>)",
            400: "rgb(var(--core-primary-400) / <alpha-value>)",
            500: "rgb(var(--core-primary-500) / <alpha-value>)",
            600: "rgb(var(--core-primary-600) / <alpha-value>)",
            700: "rgb(var(--core-primary-700) / <alpha-value>)",
            800: "rgb(var(--core-primary-800) / <alpha-value>)",
            900: "rgb(var(--core-primary-900) / <alpha-value>)",
            1000: "rgb(var(--core-primary-1000) / <alpha-value>)",
          },
          secondary: {
            500: "rgb(var(--core-secondary-500) / <alpha-value>)",
            600: "rgb(var(--core-secondary-600) / <alpha-value>)",
          },
          accent: {
            500: "rgb(var(--core-accent-500) / <alpha-value>)",
            600: "rgb(var(--core-accent-600) / <alpha-value>)",
            700: "rgb(var(--core-accent-700) / <alpha-value>)",
          },
          gray: {
            0: "rgb(var(--core-gray-0) / <alpha-value>)",
            50: "rgb(var(--core-gray-50) / <alpha-value>)",
            100: "rgb(var(--core-gray-100) / <alpha-value>)",
            200: "rgb(var(--core-gray-200) / <alpha-value>)",
            300: "rgb(var(--core-gray-300) / <alpha-value>)",
            400: "rgb(var(--core-gray-400) / <alpha-value>)",
            500: "rgb(var(--core-gray-500) / <alpha-value>)",
            600: "rgb(var(--core-gray-600) / <alpha-value>)",
            700: "rgb(var(--core-gray-700) / <alpha-value>)",
            750: "rgb(var(--core-gray-750) / <alpha-value>)",
            800: "rgb(var(--core-gray-800) / <alpha-value>)",
            850: "rgb(var(--core-gray-850) / <alpha-value>)",
            870: "rgb(var(--core-gray-870) / <alpha-value>)",
            900: "rgb(var(--core-gray-900) / <alpha-value>)",
            950: "rgb(var(--core-gray-950) / <alpha-value>)",
            1000: "rgb(var(--core-gray-1000) / <alpha-value>)",
          },
        },
        // LAYER 2: Color System (Semantic)
        surface: {
          primary: "var(--color-surface-primary)",
          secondary: "var(--color-surface-secondary)",
          tertiary: "var(--color-surface-tertiary)",
          container: "var(--color-surface-container)",
          "container-high": "var(--color-surface-container-high)",
        },
        border: {
          DEFAULT: "var(--color-border-default)",
          hover: "var(--color-border-hover)",
          focus: "var(--color-border-focus)",
          error: "var(--color-border-error)",
          success: "var(--color-border-success)",
        },
        action: {
          primary: {
            DEFAULT: "var(--color-action-primary)",
            hover: "var(--color-action-primary-hover)",
            active: "var(--color-action-primary-active)",
            disabled: "var(--color-action-primary-disabled)",
          },
          secondary: {
            DEFAULT: "var(--color-action-secondary)",
            hover: "var(--color-action-secondary-hover)",
            active: "var(--color-action-secondary-active)",
            disabled: "var(--color-action-secondary-disabled)",
          },
          accent: {
            DEFAULT: "var(--color-action-accent)",
            hover: "var(--color-action-accent-hover)",
            active: "var(--color-action-accent-active)",
          },
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
          disabled: "var(--color-text-disabled)",
          inverse: "var(--color-text-inverse)",
        },
        icon: {
          primary: "var(--color-icon-primary)",
          secondary: "var(--color-icon-secondary)",
        },
        background: "var(--color-background)",
        "on-background": "var(--color-on-background)",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-hero-text": "var(--gradient-hero-text)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;