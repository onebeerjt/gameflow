import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0B0F',
        surface: '#12131A',
        elevated: 'rgba(255,255,255,0.06)',
        textPrimary: '#F5F7FA',
        textSecondary: 'rgba(245,247,250,0.72)',
        neon: '#00FF9C',
        electric: '#3B82F6',
        danger: '#FF3B30',
        gold: '#F5C451'
      },
      boxShadow: {
        glow: '0 0 80px rgba(0,255,156,0.2)',
        card: '0 18px 45px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)'
      },
      borderRadius: {
        panel: '1.25rem'
      },
      fontFamily: {
        display: ['Rajdhani', 'Oswald', 'sans-serif'],
        body: ['Manrope', 'Sora', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
