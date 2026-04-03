/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(214 32% 91% / <alpha-value>)",
        input: "hsl(214 32% 91% / <alpha-value>)",
        ring: "hsl(221 83% 53% / <alpha-value>)",
        background: "hsl(0 0% 100% / <alpha-value>)",
        foreground: "hsl(222 84% 5% / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(221 83% 53% / <alpha-value>)",
          foreground: "hsl(210 40% 98% / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(217 91% 60% / <alpha-value>)",
          foreground: "hsl(210 40% 98% / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(0 84% 60% / <alpha-value>)",
          foreground: "hsl(210 40% 98% / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(210 11% 71% / <alpha-value>)",
          foreground: "hsl(215 16% 47% / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(49 89% 58% / <alpha-value>)",
          foreground: "hsl(0 0% 0% / <alpha-value>)",
        },
        card: {
          DEFAULT: "hsl(0 0% 100% / <alpha-value>)",
          foreground: "hsl(222 84% 5% / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
}

