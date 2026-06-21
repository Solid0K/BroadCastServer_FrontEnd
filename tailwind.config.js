/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#070b07',
        surface: '#0d120d',
        primary: '#8cff8c',
        accent: '#39ff14',
        muted: '#5ea75e',
        warning: '#ffd54f',
        error: '#ff6b6b',
        cyan: '#5ef1ff',
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "'Fira Code'", 'ui-monospace', 'monospace'],
      },
      keyframes: {
        flicker: {
          '0%, 96%, 100%': { opacity: '1' },
          '97%': { opacity: '0.92' },
          '98%': { opacity: '1' },
          '99%': { opacity: '0.96' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(57,255,20,0.15), inset 0 0 20px rgba(57,255,20,0.03)' },
          '50%': { boxShadow: '0 0 14px rgba(57,255,20,0.25), inset 0 0 24px rgba(57,255,20,0.06)' },
        },
      },
      animation: {
        flicker: 'flicker 6s infinite',
        blink: 'blink 1s step-start infinite',
        fadeInUp: 'fadeInUp 0.18s ease-out',
        glowPulse: 'glowPulse 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
