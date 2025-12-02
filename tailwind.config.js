/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  extend: {
    colors: {
      berry: "#880D1E",
      raspberry: "#DD2D4A",
      bubblegum: "#F26A8D",
      pinkmist: "#F49CBB",
      lightcyan: "#CBEEF3",
    }
  }
},
  plugins: [],
}
