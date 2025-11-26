/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./views/**/*.{ejs,html}', './public/**/*.{js,css}'],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
  daisyui: {
    themes: ['dim'],
  },
};
