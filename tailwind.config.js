/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cmf: {
          orange: "#FF5500",
          "orange-hover": "#FF6A00",
          "orange-glow": "rgba(255, 85, 0, 0.35)",
          cyan: "#00E5FF",
          "cyan-glow": "rgba(0, 229, 255, 0.35)",
          red: "#D71921",
        },
        obsidian: {
          950: "#000000",
          900: "#0A0A0A",
          850: "#0F0F0F",
          800: "#141414",
          700: "#1F1F1F",
          border: "rgba(255, 255, 255, 0.08)",
          "border-bright": "rgba(255, 255, 255, 0.18)",
        }
      },
      fontFamily: {
        mono: ["'Space Mono'", "'JetBrains Mono'", "monospace"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "cmf-glow": "none",
        "cyan-glow": "none",
        "hud-card": "none",
      }
    },
  },
  plugins: [],
}
