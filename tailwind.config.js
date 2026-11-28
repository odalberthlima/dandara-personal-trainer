/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#08080A",
        surface: "#111114",
        elevated: "#16161B",
        accent: {
          DEFAULT: "#F97316",
          hover: "#EA580C",
          light: "#FB923C",
        },
      },
      fontFamily: {
        heading: ['"Oswald"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        "accent-glow": "0 8px 28px rgba(249, 115, 22, 0.28)",
        "accent-glow-strong": "0 12px 36px rgba(249, 115, 22, 0.42)",
      },
    },
  },
  plugins: [],
};
