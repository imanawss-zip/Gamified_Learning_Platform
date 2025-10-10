/*******************
 * Tailwind Config *
 *******************/
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef9ff',
          100: '#d9f0ff',
          200: '#b9e3ff',
          300: '#86d0ff',
          400: '#4ab8ff',
          500: '#1e9eff',
          600: '#0a7fe0',
          700: '#0763b2',
          800: '#084f8c',
          900: '#0a426f',
        }
      },
      boxShadow: {
        glow: '0 10px 30px rgba(30, 158, 255, 0.35)',
        soft: '0 10px 25px rgba(0,0,0,0.08)'
      },
    }
  },
  plugins: []
}
