import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"Libre Baskerville"', 'Georgia', 'serif'],
        'mono': ['"IBM Plex Mono"', 'monospace'],
        'sans': ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#F8F2E4',
          100: '#EFE3C8',
          200: '#DCC5A0',
          300: '#C8A97B',
        },
        warmgray: {
          100: '#E8DED0',
          200: '#D5C8B5',
          400: '#8D867C',
          600: '#5A554C',
          800: '#302D28',
          900: '#171512',
        },
        red: {
          soviet: '#B6372E',
          dark: '#7D1F18',
          light: '#D35247',
        },
        blue: {
          navy: '#12324F',
          steel: '#2A5A82',
          light: '#4D86B2',
        },
        amber: {
          alert: '#CF8A30',
          light: '#E0A246',
        }
      },
      backgroundImage: {
        'paper-texture': "url('/textures/paper.svg')",
        'noise': "url('/textures/noise.svg')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'blink': 'blink 1.2s step-end infinite',
        'radar-spin': 'spin 4s linear infinite',
        'countdown': 'countdown 1s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        countdown: {
          from: { strokeDashoffset: '0' },
          to: { strokeDashoffset: '283' },
        }
      },
      boxShadow: {
        'paper': '2px 4px 20px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.12)',
        'inset-top': 'inset 0 4px 12px rgba(0,0,0,0.06)',
      }
    },
  },
  plugins: [],
}
export default config
