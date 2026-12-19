/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blinkit: '#F7CB15',
        zepto: '#8A2BE2',
        instamart: '#FC8019',
        bbnow: '#84C225',
      }
    },
  },
  plugins: [],
}
