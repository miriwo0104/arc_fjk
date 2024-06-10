import type { Config } from 'tailwindcss'

export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F08300",
        "primary-light": "#FDF6E6",
        secondary: "#F06500",
        "secondary-light": "#FEF0E6",
        tertiary: "#ECAA00",
        "tertiary-light": "#FCF6E7",
      },
    },
  },
  plugins: [],
} satisfies Config

