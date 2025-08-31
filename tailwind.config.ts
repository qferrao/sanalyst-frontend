import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Use Instrument Sans for sans-serif text and Instrument Serif for serif text
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      },
      colors: {
        // neutral & subtle colours inspired by cohere.com
        canvas: '#0A0A0B',
        ink: '#0E0F12',
        mist: '#F7F7F8',
        brand: '#3E3EFF',
        accent: '#6366F1',
        primary: '#3E3EFF',
        secondary: '#F2F2F2',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};
export default config;