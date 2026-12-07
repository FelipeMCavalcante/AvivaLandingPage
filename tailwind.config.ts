import type { Config } from 'tailwindcss';

/**
 * Identidade visual Aviva
 * - noite: azul-noite das fotos de adoração (fundo principal)
 * - aviva: azul do logo
 * - chama: âmbar da chama ("reavivar a chama do dom de Deus", 2Tm 1,6)
 * - papel: fundo claro para leitura
 */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        noite: {
          DEFAULT: '#0A1130',
          2: '#111B47',
          3: '#1B2864',
        },
        aviva: {
          DEFAULT: '#3871FE',
          claro: '#6E96FF',
          escuro: '#2450D6',
        },
        'aviva-blue': '#3871FE',
        chama: {
          DEFAULT: '#F4A93C',
          clara: '#FFBA55',
          funda: '#9E5414',
        },
        papel: {
          DEFAULT: '#EEF1F8',
          2: '#E1E6F2',
        },
        tinta: {
          DEFAULT: '#0A1130',
          suave: '#4A5375',
        },
        nevoa: {
          DEFAULT: '#A6B0D4',
          clara: '#C9D0EA',
        },
      },
      fontFamily: {
        sans: ['"Onest Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        display: ['var(--font-neueMachinaBold)', '"Onest Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
        neueBold: ['var(--font-neueMachinaBold)'],
        neueLight: ['var(--font-neueMachinaLight)'],
        ozik: ['var(--font-ozikBold)'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        brilho: '0 0 80px rgba(244,169,60,.22)',
        cartao: '0 1px 2px rgba(10,17,48,.06), 0 8px 24px -8px rgba(10,17,48,.12)',
        elevado: '0 24px 60px -20px rgba(10,17,48,.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        tremula: {
          '0%,100%': { opacity: '.85', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .7s cubic-bezier(.2,.7,.2,1) both',
        'fade-in': 'fade-in .25s ease-out both',
        'slide-in-right': 'slide-in-right .32s cubic-bezier(.2,.7,.2,1) both',
        'pop-in': 'pop-in .28s cubic-bezier(.2,.7,.2,1) both',
        tremula: 'tremula 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
