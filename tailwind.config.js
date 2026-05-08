/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-space': '#0a0e27',
        'nebula': '#1a1f4e',
        'aurora-cyan': '#00d9ff',
        '翠绿': '#00ff88',
        '暖橙': '#ff6b35',
        '银白': '#e8eaed',
      },
      fontFamily: {
        'sans': ['Noto Sans SC', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
