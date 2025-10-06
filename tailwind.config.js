/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 12%, 6%)',
        surface: 'hsl(240, 10%, 10%)',
        'surface-hover': 'hsl(240, 10%, 14%)',
        border: 'hsl(240, 8%, 18%)',
        text: 'hsl(0, 0%, 98%)',
        'text-muted': 'hsl(240, 5%, 65%)',
        primary: 'hsl(280, 95%, 58%)',
        accent: 'hsl(45, 100%, 55%)',
        success: 'hsl(142, 76%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
        glow: 'hsla(280, 95%, 58%, 0.3)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'full': '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        card: '0 8px 32px hsla(280, 95%, 58%, 0.12), 0 2px 8px hsla(0, 0%, 0%, 0.4)',
        glow: '0 0 40px hsla(280, 95%, 58%, 0.5)',
        inner: 'inset 0 2px 4px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'coin-flip': 'coinFlip 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        glow: {
          '0%': { opacity: '0.3' },
          '100%': { opacity: '0.6' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        coinFlip: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
      },
    },
  },
  plugins: [],
}