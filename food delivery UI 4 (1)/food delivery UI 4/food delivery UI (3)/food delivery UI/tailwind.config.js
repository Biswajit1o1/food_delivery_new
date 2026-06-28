export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FC8019',
          green: '#22C55E',
        },
        dark: {
          bg: '#0F172A',
          card: '#1E293B',
          text: '#F8FAFC',
        },
        seller: {
          bg: '#090909',
          panel: '#121212',
          accent: '#ff6d3a',
          accentSoft: '#ff9b6a',
          text: '#f8f8f8',
          border: '#2b2b2b',
        },
      },
      boxShadow: {
        glow: '0 20px 50px rgba(255, 109, 58, 0.18)',
        soft: '0 10px 30px rgba(0, 0, 0, 0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
