import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { brand } from './src/brand.ts'
import { demoMiddleware } from './demo/server.mjs'

export default defineConfig(({ mode }) => {
  const appUrl = loadEnv(mode, process.cwd()).VITE_APP_URL
  const origin = appUrl ? new URL(appUrl).origin : ''
  const escape = (value: string) => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
  return { plugins: [react(), tailwindcss(), demoMiddleware(), {
    name: 'fitstreak-metadata',
    transformIndexHtml(html) {
      if (!origin) return html
      return html.replace('</head>', `<meta property="og:url" content="${escape(origin)}/" />
        <meta property="og:image" content="${escape(origin)}/transformation-social.png" />
        <script id="club-local-business" type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ExerciseGym', name: brand.name, url: origin,
          address: brand.address, telephone: brand.phone, sameAs: [brand.instagram],
        }).replaceAll('<','\\u003c')}</script></head>`)
    },
    generateBundle() {
      if (!origin) return
      const routes = ['/','/about','/facilities','/training','/personal-training','/beginner-guide','/trainers','/membership','/gallery','/offers','/contact','/join','/privacy','/terms']
      const source = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        routes.map(route => '<url><loc>' + escape(origin + route) + '</loc></url>').join('') + '</urlset>'
      this.emitFile({type:'asset',fileName:'sitemap.xml',source})
    },
  }] }
})
