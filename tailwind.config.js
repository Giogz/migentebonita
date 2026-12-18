/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        selva: { 50:'#effaf3',100:'#d8f3e2',200:'#b3e6c8',300:'#7fd2a6',400:'#47b77f',500:'#249b63',600:'#167d4e',700:'#126441',800:'#114f36',900:'#0d3b29',950:'#06231a' },
        chile: { 400:'#f8615a',500:'#ec3b33',600:'#d42620',700:'#b01c17' },
        mango: { 300:'#ffd65c',400:'#ffc629',500:'#f6ab00',600:'#d98a00' },
        zana: { 400:'#ff8a3d',500:'#f97316' },
        crema: '#fbf7ef',
        tinta: '#10201a',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 10px 30px -12px rgba(16,32,26,.25)' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        rise: { '0%': { opacity: 0, transform: 'translateY(18px)' }, '100%': { opacity: 1, transform: 'none' } },
      },
      animation: { marquee: 'marquee 40s linear infinite', floaty: 'floaty 5s ease-in-out infinite', rise: 'rise .7s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
}
