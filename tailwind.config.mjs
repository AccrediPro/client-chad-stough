/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'reading': '680px',
      },
      boxShadow: {
        'card-hover': '0 12px 40px rgba(27, 67, 50, 0.15)',
        'card': '0 4px 16px rgba(27, 67, 50, 0.08)',
      },
      letterSpacing: {
        'heading': '-0.02em',
      },
      colors: {
        // Primary: Deep Forest Green (based on #1B4332) — strong, credible, professional
        primary: {
          50: '#f0f7f3',
          100: '#d9ede1',
          200: '#b5dbc5',
          300: '#85c2a1',
          400: '#52a37a',
          500: '#358560',
          600: '#266b4c',
          700: '#1f563e',
          800: '#1b4332',
          900: '#163829',
          950: '#0b1f17',
        },
        // Secondary: Gold (based on #B8860B) — warm, empowering, premium
        secondary: {
          50: '#fefbf0',
          100: '#fdf4d6',
          200: '#fae6a8',
          300: '#f5d271',
          400: '#eebb3f',
          500: '#d4a017',
          600: '#b8860b',
          700: '#96690a',
          800: '#7a530e',
          900: '#654412',
          950: '#3a2507',
        },
        // Accent: Warm bronze/brown — grounded, earthy, trustworthy
        accent: {
          50: '#faf7f2',
          100: '#f0e8d8',
          200: '#e0ceaf',
          300: '#cdae81',
          400: '#bd935d',
          500: '#af7e47',
          600: '#9a673b',
          700: '#7f5132',
          800: '#69432d',
          900: '#573828',
          950: '#301c13',
        },
        // Gold shorthand for specific accents
        gold: {
          300: '#f5d271',
          400: '#eebb3f',
          500: '#d4a017',
          600: '#b8860b',
          700: '#96690a',
        },
      },
    },
  },
  plugins: [],
};
