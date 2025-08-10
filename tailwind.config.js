/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brown: {
          600: '#8B6E4E',
          700: '#725A40',
        },
      },
    },
  },
  plugins: [],
};