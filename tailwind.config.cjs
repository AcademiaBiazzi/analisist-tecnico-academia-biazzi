module.exports = {
  darkMode: 'class', // enable class strategy for dark mode
  content: ['./src/**/*.{js,jsx,ts,tsx,html}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220, 15%, 12%)', // dark background
        accent: 'hsl(160, 60%, 45%)', // teal accent
      },
    },
  },
  plugins: [],
};
