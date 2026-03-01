import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './case-studies/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      colors: {
        canvas: 'var(--color-canvas)',
        panel: 'var(--color-panel)',
        text: 'var(--color-text)',
        muted: 'var(--color-muted)',
        accent: 'var(--color-accent)',
        line: 'var(--color-line)',
        success: 'var(--color-success)'
      },
      boxShadow: {
        card: '0 24px 55px -28px rgba(5, 24, 42, 0.45)'
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at 15% 20%, rgba(20, 178, 189, 0.22), transparent 45%), radial-gradient(circle at 80% 12%, rgba(241, 142, 61, 0.18), transparent 38%), linear-gradient(180deg, #f4f8fa 0%, #eaf2f5 100%)'
      }
    }
  },
  plugins: []
};

export default config;
