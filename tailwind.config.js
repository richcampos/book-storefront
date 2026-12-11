/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: 'rgb(var(--color-alabaster) / <alpha-value>)',
        obsidian: 'rgb(var(--color-obsidian) / <alpha-value>)',
        vermilion: {
          DEFAULT: 'rgb(var(--color-vermilion) / <alpha-value>)',
          hover: 'rgb(var(--color-vermilion-hover) / <alpha-value>)',
          light: 'rgb(var(--color-vermilion-light) / <alpha-value>)',
        },
        amber: {
          gold: 'rgb(var(--color-amber-gold) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        reader: ['"Newsreader"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'book': '24px 32px 56px -12px rgba(17, 19, 21, 0.38), 4px 8px 16px -4px rgba(17, 19, 21, 0.2)',
        'card': '0 10px 30px -10px rgba(17, 19, 21, 0.06)',
      }
    },
  },
  plugins: [],
}
