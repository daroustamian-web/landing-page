import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // "Soft Authority" Color System
        sage: {
          DEFAULT: '#4A5D4F',
          50: '#f0f4f1',
          100: '#dce5de',
          200: '#b8c9bc',
          300: '#8fa796',
          400: '#6a8271',
          500: '#4A5D4F',
          600: '#3d4d42',
          700: '#303d34',
          800: '#242d27',
          900: '#181e1a',
        },
        brass: {
          DEFAULT: '#B8965A',
          50: '#faf6ef',
          100: '#f2e9d6',
          200: '#e5d3ad',
          300: '#d4b87e',
          400: '#c6a56a',
          500: '#B8965A',
          600: '#9a7a45',
          700: '#7a6037',
          800: '#5c482a',
          900: '#3d301c',
        },
        terracotta: {
          DEFAULT: '#C67D5A',
          50: '#fdf5f1',
          100: '#fae8df',
          200: '#f4cebe',
          300: '#eaad94',
          400: '#db8e6e',
          500: '#C67D5A',
          600: '#a8614a',
          700: '#854c3b',
          800: '#63392c',
          900: '#42261d',
        },
        // Warm linen background
        linen: {
          DEFAULT: '#FAF9F6',
          dark: '#F5F3EF',
          darker: '#EBE8E1',
        },
        // Soft black for text
        ink: '#1A1A1A',
        // Glass tint
        glass: {
          sage: 'rgba(74, 93, 79, 0.08)',
          white: 'rgba(255, 255, 255, 0.8)',
          warm: 'rgba(250, 249, 246, 0.6)',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Hero massive text
        'hero-massive': ['18vw', { lineHeight: '0.85', fontWeight: '900' }],
        'hero-large': ['12vw', { lineHeight: '0.9', fontWeight: '900' }],
        // Elegant headers
        'display': ['4rem', { lineHeight: '1.1', fontWeight: '300' }],
        'h1': ['3rem', { lineHeight: '1.15', fontWeight: '300' }],
        'h2': ['2.25rem', { lineHeight: '1.2', fontWeight: '300' }],
        'h3': ['1.5rem', { lineHeight: '1.3', fontWeight: '400' }],
        // Body
        'body': ['1.125rem', { lineHeight: '1.75' }],
        'body-lg': ['1.25rem', { lineHeight: '1.7' }],
      },
      borderRadius: {
        'card': '1.5rem',   // 24px for cards
        'button': '0.5rem', // 8px for buttons
        'badge': '2rem',    // fully rounded badges
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 40px rgba(184, 150, 90, 0.15)',
        'portal': '0 0 60px rgba(74, 93, 79, 0.3)',
        'portal-inner': 'inset 0 0 40px rgba(0, 0, 0, 0.1)',
        'button': '0 4px 12px rgba(74, 93, 79, 0.2)',
        'button-hover': '0 8px 24px rgba(198, 125, 90, 0.3)',
      },
      backdropBlur: {
        'glass': '16px',
        'badge': '12px',
      },
      animation: {
        'orbit': 'orbit 60s linear infinite',
        'orbit-reverse': 'orbit 60s linear infinite reverse',
        'float': 'float 6s ease-in-out infinite',
        'scanner': 'scanner 4s linear infinite',
        'fade-in-up': 'fadeInUp 0.4s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'ken-burns': 'kenBurns 20s ease-in-out infinite alternate',
      },
      keyframes: {
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(calc(22.5vw + 60px)) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(calc(22.5vw + 60px)) rotate(-360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanner: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1) translate(0, 0)' },
          '100%': { transform: 'scale(1.1) translate(-2%, -2%)' },
        },
      },
      spacing: {
        'section': '8rem',
        'section-sm': '5rem',
      },
    },
  },
  plugins: [],
}

export default config
