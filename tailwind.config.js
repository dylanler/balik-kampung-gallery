/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="malam"]'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        code: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ground: 'rgb(var(--bg-ground) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface) / <alpha-value>)',
        elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
        ink: 'rgb(var(--text-ink) / <alpha-value>)',
        stone: 'rgb(var(--text-stone) / <alpha-value>)',
        pandan: 'rgb(var(--accent-pandan) / <alpha-value>)',
        sambal: 'rgb(var(--accent-sambal) / <alpha-value>)',
        bata: 'rgb(var(--accent-bata) / <alpha-value>)',
        brass: 'rgb(var(--accent-brass) / <alpha-value>)',
        hairline: 'var(--border-hairline)',
      },
      transitionTimingFunction: {
        zen: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
