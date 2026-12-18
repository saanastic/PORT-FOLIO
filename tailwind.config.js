/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    screens: {},

    extend: {
      fontFamily: {
        display: ["Anton", "sans-serif"],
        script: ["Caveat", "cursive"],
      },
    },
  },

  corePlugins: {
    preflight: false,
  },
};