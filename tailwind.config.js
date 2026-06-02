/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        clearity: {
          pink: '#E91E63',
          'pink-dark': '#C2185B',
          bg: '#F2F2F2',
          border: '#D9D9D9',
          text: '#333333',
          muted: '#888888',
          tag: '#FFD54F',
          black: '#111111',
        },
      },
      fontFamily: {
        sans: ['Cafe24Oneprettynight'],
      },
      borderRadius: {
        card: '12px',
        btn: '10px',
      },
    },
  },
  plugins: [],
};
