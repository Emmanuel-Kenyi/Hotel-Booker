export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#111827',
        coral: '#ef6f61',
        lagoon: '#0f766e',
        gold: '#f6b94b',
        plum: '#6d3f8f'
      },
      boxShadow: {
        soft: '0 18px 60px rgba(15, 23, 42, 0.14)'
      }
    }
  },
  plugins: []
};
