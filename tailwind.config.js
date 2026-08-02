/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Petróleo escuro — cor primária (confiança técnica)
        navy: {
          950: '#071A2B',
          900: '#0C2A45',
          800: '#123B5E',
          700: '#1B4F79',
          600: '#276596',
        },
        // Laranja/amarelo de segurança — cor de destaque (CTAs, sinalização elétrica)
        signal: {
          500: '#F2811D',
          600: '#DD6E0E',
          400: '#F7A046',
        },
        ink: {
          50: '#F6F8FA',
          100: '#EDF1F5',
          200: '#DDE4EB',
          400: '#7C8B99',
          600: '#48566494',
          700: '#3A4552',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(12, 42, 69, 0.06), 0 1px 2px rgba(12, 42, 69, 0.08)',
        'card-hover': '0 12px 28px rgba(12, 42, 69, 0.14), 0 2px 6px rgba(12, 42, 69, 0.08)',
      },
      keyframes: {
        pulseTrace: {
          '0%, 100%': { strokeDashoffset: '0' },
          '50%': { strokeDashoffset: '24' },
        },
      },
      animation: {
        'pulse-trace': 'pulseTrace 3.5s linear infinite',
      },
    },
  },
  plugins: [],
}
