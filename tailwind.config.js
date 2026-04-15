/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx,html}',
    './public/index.html',
  ],
  theme: {
    extend: {
      colors: {
          // Core
          'background': '#0D0D0D',
          'foreground': '#F2F2F2',
          'card': '#121212',
          'card-foreground': '#F2F2F2',
          'popover': '#121212',

          // Primary / Accent
          'primary': '#2E5BFF',
          'primary-foreground': '#FFFFFF',
          'accent': '#2E5BFF',
          'accent-foreground': '#FFFFFF',

          // Secondary / Muted
          'secondary': '#1A1A1A',
          'secondary-foreground': '#F2F2F2',
          'muted-foreground': '#808080',

          // Actions
          'destructive': '#EF4444',
          'destructive-foreground': '#FAFAFA',

          // UI
          'border': '#262626',
          'input': '#262626',
          'ring': '#2E5BFF',

          // Charts
          'chart-1': '#2E5BFF',
          'chart-2': '#2A9D90',
          'chart-3': '#274754',

          // Sidebar
          'sidebar-foreground': '#F2F2F2',
          'sidebar-primary': '#2E5BFF',
          'sidebar-primary-foreground': '#FFFFFF',
          'sidebar-accent': '#1A1A1A',
          'sidebar-accent-foreground': '#F2F2F2',
          'sidebar-border': '#262626',
          'sidebar-ring': '#2E5BFF',

          // Backwards-compatible aliases used in code
          'dark-bg': '#0D0D0D',
          'dark-card': '#121212'
      },
    },
  },
  plugins: [],
}

