import { defineConfig } from 'vitest/config'
import { body, head, sitemap } from './site/page'

export default defineConfig({
  base: './', // relative paths: works under any GitHub Pages address
  plugins: [{
    name: 'coffee-house-page',
    transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--head-->', head).replace('<!--body-->', body) },
    generateBundle() { this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() }) },
  }],
  test: { environment: 'jsdom', include: ['tests/**/*.test.ts'] },
})
