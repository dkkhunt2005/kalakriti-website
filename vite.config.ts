import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const strictProductionCspPlugin = (): Plugin => ({
  name: 'strict-production-csp',
  apply: 'build',
  transformIndexHtml(html) {
    const strictCsp =
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://images.unsplash.com; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self' https://wa.me;"
    return html.replace(
      /(<meta\s+http-equiv="Content-Security-Policy"\s+content=")[^"]*("\s*\/>)/,
      `$1${strictCsp}$2`
    )
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), strictProductionCspPlugin()],
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
  build: {
    sourcemap: false,
  },
})
