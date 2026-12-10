/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'ape-blue': '#0054FA',
        'ape-navy': '#05070a',
        'ape-dark': '#0b0c10',
        'ape-grey': '#12161f',
        brandGray: '#f3f4f6',
        panelGray: '#e6e7e9',
        deepGray: '#374151'
      },
      spacing: {
        '96': '96px',
        '48': '48px',
        '44': '44px',
        '36': '36px',
        '32': '32px',
        '24': '24px',
        '22': '22px',
        '16': '16px',
        '12': '12px',
        '8': '8px',
        '6': '6px',
        '4': '4px',
        '2': '2px',
        '120': '120px',
        '70': '70px',
      },
      fontSize: {
        '120': 'clamp(4rem, 10vw, 8.5rem)',
        '64': 'clamp(2.5rem, 6vw, 4.5rem)',
        '56': 'clamp(2.5rem, 5vw, 4.5rem)',
        '48': '3rem',
        '32': '2rem',
        '26': '1.625rem',
        '20': '1.25rem',
        '16': '1rem',
        '14': '0.875rem',
        '12': '0.75rem',
        '10': '0.625rem',
      },
      borderRadius: {
        '8': '8px',
        '16': '16px',
        '2': '2px',
      },
      lineHeight: {
        'tighter': '0.9',
      }
    }
  },
  plugins: []
}
