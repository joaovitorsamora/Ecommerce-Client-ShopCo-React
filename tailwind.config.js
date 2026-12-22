module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#f3efe7',
        paper: '#fffaf0',
        ink: '#1c1915',
        clay: '#c8501f',
        moss: '#53613f',
        sand: '#e3d8c5',
      },
      screens: {
        mobile: '320px',
        xs: '480px',
        xl1024: '1024px',
        xl1440: '1440px',
      },
      fontFamily: {
        sans: ['Archivo', 'Arial', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        poppins: ['Archivo', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        editorial: '10px 10px 0 #1c1915',
        soft: '0 24px 60px rgba(28, 25, 21, 0.14)',
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.5s ease-out forwards',
        marquee: 'marquee 24s linear infinite',
      },
    },
  },
  plugins: [],
};
