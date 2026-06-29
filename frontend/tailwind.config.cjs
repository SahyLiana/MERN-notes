/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")], // <--- Must be an empty array exactly like this!
  daisyui: {
    themes: ["light", "dark", "forest"],
  },
};
