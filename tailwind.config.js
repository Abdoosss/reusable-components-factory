/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Royal Blue Elegance
        royal: {
          primary: '#0A192F',
          accent: '#1E3A8A',
          highlight: '#38BDF8',
          text: '#F8FAFC',
        },
        // Crimson Inferno
        crimson: {
          primary: '#2B0A0A',
          accent: '#991B1B',
          highlight: '#F43F5E',
          text: '#FFF1F2',
        },
        // Mystic Purple Dream
        mystic: {
          primary: '#1E1B4B',
          accent: '#6D28D9',
          highlight: '#C084FC',
          text: '#FDF4FF',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor' },
          '100%': { boxShadow: '0 0 20px currentColor, 0 0 30px currentColor' },
        },
      },
    },
  },
  plugins: [],
}