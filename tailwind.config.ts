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
      },
      fontFamily: {
        clash: ["var(--font-clash)", "sans-serif"],
        chubbo: ["var(--font-chubbo)", "sans-serif"],
        boska: ["Boska", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
