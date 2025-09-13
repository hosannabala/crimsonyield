/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{ts,tsx,js,jsx}",
    "./app/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        crimson: {
          DEFAULT: '#DC143C',
          50: '#FCE6EA',
          100: '#F9D0D7',
          200: '#F2A4B1',
          300: '#EB788B',
          400: '#E14B64',
          500: '#DC143C',
          600: '#B01031',
          700: '#870C27',
          800: '#5D081B',
          900: '#33040F'
        }
      },
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      spacing: {
        'px8': '8px'
      }
    },
  },
  plugins: [],
}