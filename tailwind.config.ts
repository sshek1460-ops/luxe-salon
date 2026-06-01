import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        salon: {
          dark: "#0F1210",
          card: "#161A17",
          border: "#202522",
          sage: "#9CAF88",
          "sage-light": "#B8C9A6",
          "sage-dark": "#7A8F66",
          gold: "#D4AF37",
          "gold-light": "#E8D07A",
          "gold-dark": "#B8962F",
          muted: "#8A9E92",
          text: "#F0F5F1",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
export default config
