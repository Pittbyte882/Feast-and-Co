/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'serif'],
        jost: ['var(--font-jost)', 'sans-serif'],
      },
      colors: {
        theme: {
          bg:      'var(--color-bg)',
          bg2:     'var(--color-bg2)',
          bg3:     'var(--color-bg3)',
          primary: 'var(--color-primary)',
          accent:  'var(--color-accent)',
          text:    'var(--color-text)',
          muted:   'var(--color-muted)',
          border:  'var(--color-border)',
          card:    'var(--color-card)',
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
    },
  },
  plugins: [],
}
