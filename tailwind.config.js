/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 36% 96%)',
        accent: 'hsl(190 65% 50%)',
        primary: 'hsl(220 89% 60%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(210 10% 15%)',
        'text-secondary': 'hsl(210 10% 40%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210,10%,15%,0.08)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
}