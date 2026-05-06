export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        barsoGreen: '#00A859',
        barsoGreenLight: '#E8F5F0',
        barsoGreenDark: '#007A4A',
        charcoal: '#1F2937',
        charcoalLight: '#374151',
        accent: '#F59E0B',
        accentLight: '#FEF3C7',
      },
      boxShadow: {
        soft: '0 24px 60px rgba(0, 0, 0, 0.12)',
        glow: '0 0 20px rgba(0, 168, 89, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
