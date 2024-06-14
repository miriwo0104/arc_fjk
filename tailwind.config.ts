import type { Config } from "tailwindcss";

export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        sp: { max: "767px" },
      },
      fontFamily: {
        candal: ["Candal", "sans-serif"],
      },
      colors: {
        primary: "#F08300",
        "primary-light": "#FDF6E6",
        "primary-hover": "#f5a84d",
        "primary-lightest": "#FFF8F0",
        secondary: "#F06500",
        "secondary-light": "#FEF0E6",
        tertiary: "#ECAA00",
        "tertiary-light": "#FCF6E7",
        green: "#06C755",
        "green-light": "#E6F9EE",
        gray: "#7B7B7B",
        "gray-hover": "#DCDCDC",
        "gray-light": "#F7F7F7",
        muted: "#CCC7C1",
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
