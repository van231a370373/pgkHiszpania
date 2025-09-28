/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./kalkulator.tsx",
    "./App.tsx",
  ],
  theme: {
    extend: {
      colors: {
        'pgk-blue': '#102A43',
        'pgk-gold': '#B4935D',
        'pgk-dark': '#121212',
        'pgk-gray': '#334155',
        // Premium enhanced colors
        'pgk-blue-light': '#1E40AF',
        'pgk-blue-dark': '#0A1929',
        'pgk-gold-light': '#D4AF37',
        'pgk-gold-dark': '#8B7355',
        'pgk-gradient-start': '#102A43',
        'pgk-gradient-end': '#1E3A8A',
        // Premium metallic effects
        'metallic-silver': '#C0C0C0',
        'platinum': '#E5E4E2',
        'luxury-charcoal': '#36454F',
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #102A43 0%, #1E3A8A 50%, #102A43 100%)',
        'gold-gradient': 'linear-gradient(135deg, #B4935D 0%, #D4AF37 50%, #B4935D 100%)',
        'luxury-overlay': 'linear-gradient(135deg, rgba(16, 42, 67, 0.9) 0%, rgba(30, 58, 138, 0.8) 100%)',
      },
      boxShadow: {
        'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(180, 147, 93, 0.1)',
        'premium': '0 20px 40px -12px rgba(16, 42, 67, 0.3), 0 8px 32px rgba(180, 147, 93, 0.1)',
        'glow-gold': '0 0 20px rgba(180, 147, 93, 0.4)',
        'glass': '0 8px 32px rgba(16, 42, 67, 0.3), 0 2px 16px rgba(180, 147, 93, 0.1)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'pulse-gold': 'pulseGold 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(180, 147, 93, 0.4)' },
          '50%': { boxShadow: '0 0 30px rgba(180, 147, 93, 0.8)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}