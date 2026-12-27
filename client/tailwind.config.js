const brandTeal = {
  50: '#eaf3f3',
  100: '#cce3e3',
  200: '#99cccc',
  300: '#66b2b2',
  400: '#338f8f',
  500: '#006666',
  600: '#004c4c',
  700: '#003b3b',
  800: '#002f2f',
  900: '#002424',
  950: '#001717',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./{pages,components,context,services}/**/*.{js,ts,jsx,tsx}",
    "./*.{tsx,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        indigo: brandTeal,
        teal: brandTeal,
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
