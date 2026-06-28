import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0b',
          900: '#0a0a0b',
          800: '#141416',
          700: '#1c1c1f',
          600: '#26262a',
        },
        gold: {
          DEFAULT: '#c9a96a',
          light: '#e0c79a',
          dark: '#a8884c',
        },
        mist: {
          DEFAULT: '#a8a8ad',
          light: '#d4d4d8',
          dark: '#6e6e74',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.18em',
      },
      maxWidth: {
        frame: '1440px',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'kenburns': {
          '0%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1.18)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        shimmer: 'shimmer 2s infinite linear',
        kenburns: 'kenburns 12s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
