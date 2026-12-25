import { defineConfig } from 'vitepress'

// configure-pages supplies "/repository" for a project site and "" at a domain root.
const base = (process.env.PAGES_BASE_PATH || '').replace(/\/+$/, '') + '/'

export default defineConfig({
  lang: 'en',
  base,
  title: 'Global Public Electric Vehicle Charging Infrastructure Annual Report (2026)',
  titleTemplate: false,
  description: 'Public EV charging across 54 countries or regions, covering market growth, accessibility, spatial equity, renewable energy and driver experiences.',
  outDir: '../dist',
  mpa: true,
  appearance: false,
  scrollOffset: 93,
  head: [
    ['link', { rel: 'icon', href: base + 'favicon.ico' }],
    ['script', {}, `try {
      if (localStorage.getItem('ev-report-theme') === 'dark') document.documentElement.classList.add('dark')
    } catch {}`]
  ],
  vite: {
    build: { assetsInlineLimit: 100000 }
  },
  // VitePress inlines the page script but also references an empty theme
  // module. Omit the latter so file:// previews don't trigger a CORS error.
  transformHtml(html) {
    if (base !== '/') return html
    return html
      .replace(/<script type="module" src="\/assets\/client-[^"]+"><\/script>/, '')
      .replace(/(href|src)="\/(?!\/)/g, '$1="./')
  }
})
