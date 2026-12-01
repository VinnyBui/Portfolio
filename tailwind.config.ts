import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        cocoa: { DEFAULT: "#452826", muted: "#7A5E55" },
        cream: { DEFAULT: "#F5EFE6", deep: "#EADFCF" },
        cherry: "#D94137",
        espresso: "#2A1715",
        crema: "#C89B6D",
        line: "#D9C9B6",
        soft: "rgb(var(--soft) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
      },
      transitionTimingFunction: {
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out-strong": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
