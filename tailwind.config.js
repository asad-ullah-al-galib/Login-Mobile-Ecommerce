/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./login.html", 
    "./create-account.html",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'Apple Color Emoji', 'Segoe UI Emoji'],
      },
      boxShadow: {
        'card': '0 20px 35px rgba(0,0,0,.18)',
        'input': 'inset 0 0 0 1px rgb(0 0 0 / .08)',
      }
    },
  },
  plugins: [],
}
