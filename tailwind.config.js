/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
    screens: {
      "f":{max:"510px"},
      "comp": {min:"511px"},
    }
  },
  plugins: [],
}

