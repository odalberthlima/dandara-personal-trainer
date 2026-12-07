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
          DEFAULT: "#9333EA",
          hover: "#7E22CE",
          light: "#C084FC",
        },
      },
      fontFamily: {
        heading: ['"Oswald"', "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        "accent-glow": "0 8px 28px rgba(147, 51, 234, 0.30)",
        "accent-glow-strong": "0 12px 36px rgba(147, 51, 234, 0.45)",
      },
    },
  },
  plugins: [],
};
