/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1e5fd9',
          dark: '#1748a8',
          light: '#eef3fd',
          bright: '#2f7bff',
        },
        ink: {
          DEFAULT: '#0b1220',
          2: '#3a4255',
          3: '#6b7280',
        },
        border: {
          DEFAULT: '#e5e7eb',
          2: '#f1f2f5',
        },
        surface: {
          DEFAULT: '#ffffff',
          soft: '#f7f8fb',
        },
        vip: '#e84a9a',
        rose: '#e11d48',
        'c1': '#f4d63a',
        'c2': '#4ec3e0',
        'c3': '#e74c5f',
        'c4': '#5fb963',
        'c5': '#f0a04a',
        'c6': '#b39ad6',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1320px',
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(11,18,32,.06)',
        md: '0 8px 24px -8px rgba(11,18,32,.18)',
      },
    },
  },
  plugins: [],
}
