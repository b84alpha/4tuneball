import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      animation: {
        'shake-ripple': 'shakeRipple 600ms cubic-bezier(0.36, 0.07, 0.19, 0.97)',
        'ambient-pulse': 'ambientPulse 3.5s ease-in-out infinite',
        'drift': 'drift 10s ease-in-out infinite',
        'fortune-appear': 'fortuneAppear 0.6s ease-out 0.4s forwards',
        'text-glow': 'textGlow 10s ease-in-out infinite',
        'bounce-subtle': 'bounceSubtle 0.8s ease-out',
        'fadeIn': 'fadeIn 0.5s ease-out forwards',
        'footer-wiggle': 'footerWiggle 0.5s ease-in-out',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      boxShadow: {
        'glow-gold': '0 0 60px rgba(255, 216, 107, 0.4)',
        'glow-pink': '0 0 60px rgba(255, 125, 192, 0.4)',
        'glow-purple': '0 0 60px rgba(179, 131, 255, 0.4)',
      },
    },
  },
  plugins: [],
}

export default config
