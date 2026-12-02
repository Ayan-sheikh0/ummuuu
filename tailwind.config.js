export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#f0769b',
        rose: '#f9c9d8',
        champagne: '#f4c694',
        lilac: '#c88ea7',
        tulip: '#f0769b',
        cream: '#fff4f7',
        plum: '#110617',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['Caveat', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', '"Amiri"', 'serif'],
      },
    },
  },
  plugins: [],
}
