/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:      '#0a0e1a',
        surface: '#111827',
        border:  '#1f2937',
        accent:  '#facc15',
      },
    },
  },
  plugins: [],
};
