/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#DC2626',
          'red-hover': '#B91C1C',
          'red-dark': '#991B1B',
          'red-deep': '#7F1D1D',
          'red-subtle': '#FEF2F2',
          'red-border': '#FECACA',
          navy: '#1E293B',
          amber: '#F59E0B',
          dark: '#1A0609',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
