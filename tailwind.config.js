/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./App.tsx"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans SC"', 'Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      colors: {
        // Mapped to R&D Tokens (CSS Variables)
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        
        // Brand/Design Specific
        gold: {
          DEFAULT: '#AE9030', // Design specific, no token yet
          base: 'var(--text-bt-default)', // #997b1b
          light: '#DAD6BE',   // Design specific
          bg: '#F9F6E8',      // Design specific
        },
        
        // Application
        app: {
          bg: '#F2F2F2', // Design specific background
        },
        
        // Preview Environment
        preview: {
          bg: '#000000',
        }
      },
      borderRadius: {
        card: 'var(--radius-card)',
      }
    },
  },
  plugins: [],
}
