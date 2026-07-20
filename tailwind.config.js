/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0B0D',
          900: '#141416',
          800: '#1D1D21',
          700: '#2A2A30',
        },
        rec: {
          400: '#FF6B6B',
          500: '#E63946',
        },
        cream: '#F2F0EA',
        fog: '#8E8B95',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
