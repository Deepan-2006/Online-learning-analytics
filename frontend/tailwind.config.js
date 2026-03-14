/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0a0c10",
          surface: "#11141b",
          primary: "#5c67f2",
          secondary: "#4a55e2",
          accent: "#9333ea",
        },
        slate: {
          900: "#0f172a",
          950: "#020617",
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #4c51bf 0%, #667eea 100%)',
        'dark-gradient': 'linear-gradient(to bottom right, #0a0c10, #11141b)',
      }
    },
  },
  plugins: [],
}

