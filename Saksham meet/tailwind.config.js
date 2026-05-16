/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'meet-blue': {
          DEFAULT: '#0A192F',
          light: '#112240',
          lighter: '#233554',
          dark: '#020C1B',
          panel: '#1A2A42'
        },
        'meet-saffron': {
          DEFAULT: '#FF9933',
          light: '#FFB366',
          dark: '#CC7A29'
        }
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out forwards',
        'fade-in': 'fadeIn 0.2s ease-out forwards',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
