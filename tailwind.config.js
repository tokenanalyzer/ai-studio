/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        surface: '#0c0c0e',
        surface2: '#121214',
        line: '#232325',
        crimson: {
          DEFAULT: '#ff2d3e',
          soft: '#ff5b68',
          deep: '#7a0c16',
          dim: '#3a0a10',
        },
        bone: '#f3f1ee',
        mute: '#8a8a92',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
        wider2: '0.2em',
      },
      backgroundImage: {
        'crimson-fade': 'linear-gradient(180deg, rgba(255,45,62,0) 0%, rgba(122,12,22,0.4) 100%)',
        'noise-grid': 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
