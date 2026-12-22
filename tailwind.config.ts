import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: 'rgb(var(--rgb-canvas) / <alpha-value>)',
        surface: 'rgb(var(--rgb-surface) / <alpha-value>)',
        'surface-soft': 'rgb(var(--rgb-surface-soft) / <alpha-value>)',
        ink: 'rgb(var(--rgb-ink) / <alpha-value>)',
        'ink-muted': 'rgb(var(--rgb-ink-muted) / <alpha-value>)',
        'ink-subtle': 'rgb(var(--rgb-ink-subtle) / <alpha-value>)',
        rosebrand: 'rgb(var(--rgb-accent) / <alpha-value>)',
        'rosebrand-soft': 'rgb(var(--rgb-accent-soft) / <alpha-value>)',
        champagne: 'rgb(var(--rgb-champagne) / <alpha-value>)',
        sage: 'rgb(var(--rgb-sage) / <alpha-value>)',
        line: 'rgb(var(--rgb-border) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};

export default config;
