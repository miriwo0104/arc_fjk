import type { Config } from "tailwindcss";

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
      animation: {
        fadeIn: "fadeIn 0.5s forwards",
        fadeOut: "fadeOut 0.5s forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": {
            display: "none",
            opacity: "0",
          },
          "100%": {
            display: "block",
            opacity: "1",
          },
        },
        fadeOut: {
          "0%": {
            display: "block",
            opacity: "1",
          },
          "100%": {
            display: "none",
            opacity: "0",
          },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
