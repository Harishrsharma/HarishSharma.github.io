/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FAF7F2",
          100: "#F4EFE6",
          200: "#EAE1D3",
          300: "#DCD0BC",
        },
        sand: {
          300: "#C9BA9F",
          400: "#B2A085",
          500: "#948167",
          600: "#73634D",
        },
        espresso: {
          700: "#3A342E",
          800: "#282420",
          900: "#1B1815",
          950: "#13110F",
        },
        bronze: {
          300: "#D9AC84",
          400: "#C48E5E",
          500: "#A66E43",
          600: "#8A5630",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
