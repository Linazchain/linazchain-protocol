import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        linaz: {
          primary: '#a855f7',
          accent: '#06b6d4',
          dark: '#0a0a0a',
          darker: '#000000',
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
} satisfies Config
