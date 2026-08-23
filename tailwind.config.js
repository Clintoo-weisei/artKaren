/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f8',
          100: '#eceef0',
          200: '#d5d9dd',
          300: '#b1b8c0',
          400: '#87909b',
          500: '#67707b',
          600: '#525a64',
          700: '#43494f',
          800: '#3a3e43',
          900: '#1a1c1f',
          950: '#0d0e10',
        },
        gold: {
          50: '#fbf8f1',
          100: '#f5ecd9',
          200: '#ead8b3',
          300: '#ddbd80',
          400: '#d3a457',
          500: '#c98f3a',
          600: '#b07832',
          700: '#8c5c2a',
          800: '#734a28',
          900: '#623f25',
        },
        teal: {
          50: '#effbfa',
          100: '#d6f5f3',
          200: '#b0ebe8',
          300: '#7adbd8',
          400: '#45c4c1',
          500: '#2aa8a5',
          600: '#228887',
          700: '#1f6c6c',
          800: '#1d5656',
          900: '#1b4747',
        },
        ember: {
          50: '#fef5f0',
          100: '#fde6d8',
          200: '#fac9ad',
          300: '#f6a476',
          400: '#f07a3f',
          500: '#e85d22',
          600: '#cf4a18',
          700: '#a83a14',
          800: '#833017',
          900: '#6b2a16',
        },
        sage: {
          50: '#f4f8f5',
          100: '#e3ede4',
          200: '#c8dacb',
          300: '#9fbca4',
          400: '#719a78',
          500: '#527d5a',
          600: '#3d6345',
          700: '#325038',
          800: '#29402e',
          900: '#213529',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-down': 'fadeDown 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('light', 'html.light &');
    },
  ],
};
