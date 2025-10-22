/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blue-gradient-start': '#a8c8ff',
        'blue-gradient-end': '#7fb3ff',
        'blue-primary': '#6b9fff',
        'blue-secondary': '#8bb4ff',
        'text-primary': '#1a1a1a',
        'text-secondary': '#666666',
        'text-muted': '#999999'
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(135deg, #a8c8ff 0%, #7fb3ff 100%)',
        'hero-gradient': 'linear-gradient(135deg, #a8c8ff 0%, #7fb3ff 50%, #6b9fff 100%)'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}