import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#ec4899',
          hover: '#db2777',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
} satisfies Config


