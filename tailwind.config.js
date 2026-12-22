module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#f4f4f4',
        paper: '#ffffff',
        ink: '#111111',
        clay: '#111111',
        moss: '#53565a',
        sand: '#e9e9e9',
        stone2: '#6b6f76',
        line: '#d9d9d9',
      },
      screens: {
        tiny: '280px',
        mobile: '320px',
        xs: '480px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Arial Narrow', 'sans-serif'],
        mono: ['Manrope', 'Arial', 'sans-serif'],
        poppins: ['Manrope', 'Arial', 'sans-serif'],
        quote: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px rgba(17, 17, 17, 0.14)',
        soft: '0 16px 42px rgba(17, 17, 17, 0.09)',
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
