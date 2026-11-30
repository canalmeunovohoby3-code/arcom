/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0B0A',
        graphite: '#181A17',
        steel: '#2C2F29',
        concrete: '#8C8F86',
        bone: '#F7F6F2',
        mist: '#ECEBE5',
        stone: '#E3E1D9',
        paper: '#FBFAF7',
        gold: {
          DEFAULT: '#E9B21C',
          light: '#F4C94C',
          dark: '#B98A0B',
          deep: '#7A5900',
        },
        ember: '#ED7A22',
        hb: '#C8102E',
      },
      fontFamily: {
        display: [
          '"Source Sans 3"',
          'Arial',
          '"Helvetica Neue"',
          'Helvetica',
          'sans-serif',
        ],
        sans: [
          '"Source Sans 3"',
          'Arial',
          '"Helvetica Neue"',
          'Helvetica',
          'sans-serif',
        ],
        mono: [
          '"Source Sans 3"',
          'Arial',
          '"Helvetica Neue"',
          'Helvetica',
          'sans-serif',
        ],
      },
      maxWidth: {
        shell: '1240px',
      },
      boxShadow: {
        panel: '0 26px 60px -38px rgba(10, 11, 10, 0.3)',
      },
      keyframes: {
        'wa-pulse': {
          '0%': { transform: 'scale(1)', opacity: '0.45' },
          '70%': { transform: 'scale(1.7)', opacity: '0' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
      },
      animation: {
        'wa-pulse': 'wa-pulse 3.2s cubic-bezier(0.25, 0.8, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
};
