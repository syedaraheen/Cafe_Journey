/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kurtos': {
          50: '#FFF8E1',
          100: '#FFECB3',
          200: '#FFE082',
          300: '#FFD54F',
          400: '#FFCA28',
          500: '#FFC107',
          600: '#FFB300',
          700: '#FFA000',
          800: '#FF8F00',
          900: '#FF6F00',
        },
        'warm': {
          50: '#FFF8F0',
          100: '#FFE8CC',
          200: '#FFD199',
          300: '#FFB966',
          400: '#FFA233',
          500: '#FF8B00',
          600: '#E67E00',
          700: '#CC7100',
          800: '#B36400',
          900: '#995700',
        },
        'cocoa': {
          50: '#FDF8F3',
          100: '#FAE8D8',
          200: '#F5D1B8',
          300: '#EFB998',
          400: '#E8A178',
          500: '#E18958',
          600: '#D47A49',
          700: '#C66B3A',
          800: '#B85C2B',
          900: '#AA4D1C',
        }
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'script': ['PaisleyCupcake', 'cursive'],
        'display': ['PaisleyCupcake', 'Georgia', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'swirl': 'swirl 3s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        swirl: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} 