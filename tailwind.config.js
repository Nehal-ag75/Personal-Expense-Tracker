/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'mint-green': '#A8E6CF',
        'sky-blue': '#87CEEB',
        'light-beige': '#F5F5DC',
      },
    },
  },
  plugins: [],
}

