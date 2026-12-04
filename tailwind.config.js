/** @type {import('tailwindcss').Config} */
export default {
  // Detecta automáticamente el tema claro u oscuro del teléfono/sistema operativo
  darkMode: 'media',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cetpro: {
          navy: '#07255B',
          blue: '#0B3B8C',
          royal: '#1E3A8A',
          sky: '#2563EB',
          light: '#EFF6FF',
          gold: '#D97706',
          amber: '#F59E0B',
          amberLight: '#FEF3C7',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 59, 140, 0.10)',
        card: '0 20px 40px -15px rgba(11, 59, 140, 0.14)',
        glow: '0 0 25px rgba(245, 158, 11, 0.35)',
      },
    },
  },
  plugins: [],
};
