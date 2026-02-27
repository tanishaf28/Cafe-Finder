/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oat: {
          50: '#faf9f7',
          100: '#f5f3ef',
          200: '#ebe7df',
          300: '#e0d9ce',
          400: '#d1c5b3',
          500: '#c2b199',
        },
        sage: {
          50: '#f7f8f6',
          100: '#e8ebe6',
          200: '#d3d9cd',
          300: '#b5c0ad',
          400: '#9aa892',
          500: '#7f8f77',
        },
        terracotta: {
          50: '#faf5f3',
          100: '#f5e8e3',
          200: '#ebd1c7',
          300: '#deb5a5',
          400: '#cb9380',
          500: '#b87565',
        },
      },
      fontFamily: {
        headline: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        body: ['Nunito', 'Quicksand', 'Rounded', 'sans-serif'],
        label: ['Arial', 'Helvetica', 'sans-serif'],
      },
      boxShadow: {
        'polaroid': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 8px 16px -2px rgba(0, 0, 0, 0.08)',
        'polaroid-hover': '0 10px 20px -3px rgba(0, 0, 0, 0.15), 0 12px 24px -4px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fill-cup': 'fillCup 2s ease-in-out',
        'confetti': 'confetti 0.8s ease-out',
        'vibrate': 'vibrate 0.3s linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        fillCup: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0)', opacity: '0' },
        },
        vibrate: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
      },
    },
  },
  plugins: [],
}
