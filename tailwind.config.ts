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
        // Primary blue palette - bright and airy
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',  // Main primary
          600: '#2563eb',  // Primary hover
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Neutral warm grays for text
        gray: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
        // Background colors - white with very subtle warmth
        background: {
          DEFAULT: '#ffffff',
          alt: '#f8fafc',      // Very light gray-blue
          muted: '#f1f5f9',    // Light gray-blue for sections
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Senior-friendly sizes
        'body': ['1.125rem', { lineHeight: '1.75' }],      // 18px base
        'body-lg': ['1.25rem', { lineHeight: '1.75' }],    // 20px
        'h1': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'h2': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      borderRadius: {
        'soft': '0.75rem',   // 12px - soft, cozy corners
        'softer': '1rem',    // 16px
        'card': '1.25rem',   // 20px for cards
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.05), 0 4px 16px -4px rgba(0, 0, 0, 0.08)',
        'card': '0 4px 12px -4px rgba(0, 0, 0, 0.05), 0 8px 24px -8px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 8px 16px -6px rgba(0, 0, 0, 0.08), 0 16px 32px -12px rgba(0, 0, 0, 0.12)',
        'button': '0 4px 14px -3px rgba(59, 130, 246, 0.4)',
        'button-hover': '0 6px 20px -4px rgba(59, 130, 246, 0.5)',
      },
      spacing: {
        'section': '6rem',      // Generous section spacing
        'section-sm': '4rem',
      },
    },
  },
  plugins: [],
}

export default config
