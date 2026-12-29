/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Host Grotesk"', "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        paper: "rgb(var(--color-paper-rgb) / <alpha-value>)",
        surface: "rgb(var(--color-surface-rgb) / <alpha-value>)",
        ink: "rgb(var(--color-ink-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-muted-rgb) / <alpha-value>)",
        mist: "var(--color-mist)",
        hairline: "var(--color-hairline)",
        pop: "var(--color-pop)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(24, 30, 48, 0.05), 0 10px 28px -10px rgba(24, 30, 48, 0.16)",
        lift: "0 2px 6px rgba(24, 30, 48, 0.08), 0 18px 38px -12px rgba(24, 30, 48, 0.22)",
        soft: "0 1px 2px rgba(24, 30, 48, 0.04), 0 6px 18px -8px rgba(24, 30, 48, 0.12)",
      },
      transitionTimingFunction: {
        glide: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      borderRadius: {
        nav: "1.75rem",
      },
    },
  },
  plugins: [],
};
