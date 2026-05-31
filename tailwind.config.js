/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Cormorant Garamond — high-contrast editorial serif for headings
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        // Open Sans — highly legible for all body copy and UI text
        sans: ['Open Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Brand forest-green palette
        forest: {
          950: '#0a1a10',
          900: '#0d1f15',
          850: '#0f2318',
          800: '#122518',
          700: '#162d1e',
          600: '#1a3523',
          500: '#1d3a28',
          400: '#243e2e',
          300: '#2f5240',
          200: '#3a5e48',
          100: '#4a7058',
        },
        // Gold accent — warm metallic, used sparingly
        gold: {
          DEFAULT: '#C8A96E',
          50:  '#FAF5EC',
          100: '#F0E5CA',
          200: '#E0CB96',
          400: '#C8A96E',
          500: '#B8914A',
          600: '#9A7535',
        },
      },
      letterSpacing: {
        widest: '0.4em',
        wider:  '0.25em',
      },
    },
  },
  plugins: [],
};
