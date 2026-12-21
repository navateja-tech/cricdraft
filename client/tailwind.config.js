/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0E14',
        stadium: '#05070A',
        amberGold: {
          DEFAULT: '#F59E0B',
          bright: '#FBBF24',
          dark: '#B45309'
        },
        emeraldWin: '#10B981',
        roseDanger: '#F43F5E',
        ink: {
          primary: '#FFFFFF',
          secondary: '#94A3B8'
        }
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        amberGlow: '0 0 0 1.5px #FBBF24, 0 0 22px rgba(245, 158, 11, 0.35)',
        emeraldGlow: '0 0 18px rgba(16, 185, 129, 0.28)',
        roseGlow: '0 0 18px rgba(244, 63, 94, 0.28)',
        glassCard: '0 8px 32px rgba(0, 0, 0, 0.45)'
      }
    }
  },
  plugins: []
};
