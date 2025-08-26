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
        default: "#333",
        "default-light": "#bdbdbd",
        primary: "#F08300",
        "primary-light": "#FFF8F0",
        secondary: "#E95400",
        "secondary-light": "#FFF8F0",
        tertiary: "#ECAA00",
        "tertiary-light": "#FCF6E7",
        green: "#06C755",
        "green-light": "#E6F9EE",
        gray: "#7B7B7B",
        "gray-hover": "#DCDCDC",
        "gray-light": "#F7F7F7",
        caution: "#cc0000",
        brown: "#975200",
        muted: "#CCC7C1",
        "muted-dark": "#bbbbbb",
        faint: "#dedede",
      },
      backgroundImage: {
        "primary-gradient":
          "linear-gradient(90deg, #E95400 1%, #F08300 53%, #E2A406 100%)",
        "primary-gradient-hover":
          "linear-gradient(90deg, #E95400 1%, #F08300 100%)",
      },
      animation: {
        fadeIn: "fadeIn 0.5s forwards",
        fadeOut: "fadeOut 0.5s forwards",
        infiniteScroll: "infiniteScroll 80s linear infinite",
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
        infiniteScroll: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(calc(-50% - 8px))",
          },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
