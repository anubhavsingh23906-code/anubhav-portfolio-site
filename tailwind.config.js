/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08090d",
        surface: "#101219",
        accent: "#76a8ff",
        violet: "#9b8cff",
      },
    },
  },
  plugins: [],
};
