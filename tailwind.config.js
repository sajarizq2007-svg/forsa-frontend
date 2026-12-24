/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forsa: {
          primary: '#183153',
          secondary: '#2563EB',
          success: '#16A34A',
          bg: '#F8FAFC',
          card: '#FFFFFF',
          'text-main': '#1E293B',
          'text-muted': '#64748B',
          warning: '#F59E0B',
          danger: '#DC2626',
        }
      }
    },
  },
  plugins: [],
}