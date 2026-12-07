/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: { xs: '480px' },
      colors: {
        'cut-red': '#E52229',
        'cut-red-dark': '#7A1116',
        'cut-red-deep': '#520A0E',
        'cut-dark': '#18181B',
        'cut-gray': '#F7F7F9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
