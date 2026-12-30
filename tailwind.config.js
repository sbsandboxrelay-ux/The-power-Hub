/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Simple, clean, easy-to-read font stack as requested
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      colors: {
        // Dark charcoal/black palette inspired by The Power Hub interior
        charcoal: {
          950: '#0b0b0c',
          900: '#111113',
          800: '#191a1d',
          700: '#24262b',
          600: '#34373e',
        },
        // Bold orange and warm LED amber accents inspired by the gym's pillars & strip lights
        power: {
          orange: '#f97316',
          orangeDark: '#ea580c',
          amber: '#fbbf24',
        },
      },
      boxShadow: {
        amberGlow: '0 0 28px rgba(249, 115, 22, 0.22)',
      },
    },
  },
  plugins: [],
}
