/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // toggle dark mode with 'class'
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand colors
        primary: "#1D4ED8", // Blue for buttons, active nav
        secondary: "#9333EA", // Purple accent
        accent: "#F59E0B", // Amber accent

        // Grayscale for light/dark mode
        gray: {
          50: "#F9FAFB", // Light background
          100: "#F3F4F6", // Card background
          300: "#D1D5DB", // Borders
          500: "#6B7280", // Text secondary
          700: "#374151", // Text main
          800: "#1F2937", // Dark card bg
          900: "#111827", // Dark mode background
          950: "#0F0F0F", // Very dark background
        },
      },

      spacing: {
        128: "32rem",
        144: "36rem",
      },

      borderRadius: {
        "2xl": "1.5rem",
        "4xl": "2rem",
      },

      boxShadow: {
        card: "0 4px 10px rgba(0,0,0,0.05)",
        button: "0 2px 6px rgba(0,0,0,0.1)",
      },

      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        mono: ["Fira Code", "monospace"],
      },

      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
      },

      transitionProperty: {
        height: "height",
        spacing: "margin, padding",
        colors: "background-color, border-color, color, fill, stroke",
      },

      keyframes: {
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },

      animation: {
        spinSlow: "spinSlow 20s linear infinite",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
