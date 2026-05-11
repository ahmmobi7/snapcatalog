/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './App.jsx',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
        mono:    ['DM Mono', 'monospace'],
      },
      colors: {
        surface: '#F5F5F7',
        ink:     '#1D1D1F',
        muted:   '#6E6E73',
        border:  '#D1D1D6',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
};
