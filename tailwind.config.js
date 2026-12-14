/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0708',
        charcoal: '#120D0E',
        panel: '#171012',
        ivory: '#F2ECE1',
        muted: '#9A8F8A',
        crimson: '#9E232B',
        ruby: '#C93842',
        cyan: '#38BDF8',
        violet: '#818CF8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        editorial: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-crimson':
          'radial-gradient(circle at center, rgba(158, 35, 43, 0.28) 0%, rgba(10, 7, 8, 0) 70%)',
        'radial-telemetry':
          'radial-gradient(circle at center, rgba(56, 189, 248, 0.14) 0%, rgba(10, 7, 8, 0) 70%)',
      },
    },
  },
  plugins: [],
};
