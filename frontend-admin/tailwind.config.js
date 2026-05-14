export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        khmer: ['Battambang', 'sans-serif']
      },
      colors: {
        shell: '#fdfaf6',
        panel: '#ffffff',
        graphite: '#1c1917',
        muted: '#857d77',
        coral: '#f4a298',
        rose: '#d29686',
        sage: '#7d9e80',
        night: '#0f172a'
      },
      boxShadow: {
        admin: '0 20px 60px rgba(17, 24, 39, 0.05), 0 4px 6px -4px rgba(185, 130, 114, 0.1)'
      }
    }
  },
  plugins: []
};
