/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060E1C',
          900: '#0B1929',
          800: '#0F2240',
          700: '#162D54',
          600: '#1D3A6E',
          500: '#254888',
        },
        gold: {
          700: '#8B6420',
          600: '#A07A2B',
          500: '#C49A3E',
          400: '#D4AD55',
          300: '#E8CC80',
          200: '#F0DFA0',
        },
        teal: {
          800: '#164B56',
          700: '#1D6B79',
          600: '#2D7B8C',
          500: '#3B8FA2',
          400: '#5BA8B8',
          300: '#86C4D0',
        },
        cream: {
          50: '#FDFCFA',
          100: '#FAF9F6',
          200: '#F5F3EE',
          300: '#ECE9E2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.2em',
      },
    },
  },
  plugins: [],
}
