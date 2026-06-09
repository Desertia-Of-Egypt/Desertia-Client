/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#FDF8F0', 100: '#F5ECD8', 200: '#E8D5A3', 300: '#D4A853', 400: '#C17F4E', 500: '#B8923E' },
        night: { 50: '#F0F4F8', 100: '#D9E2EC', 200: '#BCCCDC', 300: '#9FB3C8', 400: '#829AB1', 500: '#627D98', 600: '#486581', 700: '#334E68', 800: '#243B53', 900: '#102A43', 950: '#0B1D2E' },
        mood: { adventure: '#F5C6A5', peace: '#C5D5F0', luxury: '#F5E6A3', spiritual: '#A8E6CF' }
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
