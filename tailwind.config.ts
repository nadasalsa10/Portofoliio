import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        soot: '#0a0908',
        pitch: '#050404',
        crypt: '#100d0b',
        vellum: '#e9e0cc',
        'vellum-2': '#c9bda3',
        mute: '#8a8071',
        faint: '#3a342c',
        gold: '#c8a24e',
        'gold-2': '#e6c887',
        'gold-deep': '#7c5f28',
        oxblood: '#7a2129',
        verdigris: '#527a6a',
        ember: '#d97a34',
      },
    },
  },
  plugins: [],
};

export default config;
