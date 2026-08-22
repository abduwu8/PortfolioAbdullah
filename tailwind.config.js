/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'Times New Roman', 'serif'],
      },
      colors: {
        p: {
          bg: 'var(--p-bg)',
          'bg-elevated': 'var(--p-bg-elevated)',
          surface: 'var(--p-surface)',
          text: 'var(--p-text)',
          muted: 'var(--p-text-muted)',
          line: 'var(--p-line)',
          border: 'var(--p-border)',
          'border-strong': 'var(--p-border-strong)',
          ring: 'var(--p-ring)',
          dot: 'var(--p-dot)',
        },
      },
      boxShadow: {
        'p-card': '0 0 0 1px var(--p-card-shadow)',
      },
    },
  },
  plugins: [],
}
