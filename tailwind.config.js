/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        ring: 'hsl(var(--ring))',
      },
      animation: {
        'border-beam': 'border-beam 15s linear infinite',
        'shine': 'shine var(--duration) infinite linear',
      },
      keyframes: {
        'border-beam': {
          '0%, 100%': { 'offset-distance': '0%' },
          '50%': { 'offset-distance': '100%' },
        },
        'shine': {
          '0%': { 'background-position': '0% 0%' },
          '50%': { 'background-position': '100% 100%' },
          '100%': { 'background-position': '0% 0%' },
        },
      },
    },
  },
  plugins: [],
}
