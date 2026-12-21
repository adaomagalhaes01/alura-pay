/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        alura: {
          DEFAULT: '#7656D6',
          light: '#A58BEF',
          dark: '#6040BD',
          deep: '#1F1836',
          pink: '#FF2A85',
          pinkSoft: '#FFE8F2',
          blue: '#5B9BEE',
          blueSoft: '#EAF2FF',
          bg: '#F8F7FC',
          surface: '#FFFFFF',
          text: '#252238',
          muted: '#7B788A',
          border: '#EAE7F1',
          success: '#32B77A',
          successSoft: '#EAF7F1',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"DM Sans"', 'sans-serif'],
        display: ['Manrope', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(37, 34, 56, 0.08)',
        card: '0 20px 50px -15px rgba(118, 86, 214, 0.14)',
        glow: '0 14px 36px -8px rgba(255, 42, 133, 0.25)',
      },
    },
  },
  plugins: [],
};
