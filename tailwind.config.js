/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: 'var(--accent)',
        forest: '#0B6E50',
        emerald: {
          deep: '#07503C',
        },
        gold: {
          antique: '#3CC9A3',
          light: '#8FE8CF',
          muted: '#1560AE',
        },
        ivory: {
          soft: '#FFFFFF',
          warm: '#F0FAF8',
        },
        herbal: '#1F7A5A',
        earth: '#0B6E50',
      },
      fontFamily: {
        serif: ['Outfit', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Poppins', 'system-ui', 'sans-serif'],
        numeric: ['Outfit', 'Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        luxury: '0.26em',
      },
      backgroundImage: {
        'radial-gold':
          'radial-gradient(circle at center, rgba(60, 201, 163, 0.16) 0%, rgba(60, 201, 163, 0) 70%)',
      },
    },
  },
  plugins: [],
};
