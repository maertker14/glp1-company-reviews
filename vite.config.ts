import { existsSync, readFileSync, statSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Makes `vite preview` resolve URLs like GitHub Pages: /x serves x.html, unknown pages get 404.html. */
const githubPagesPreview: Plugin = {
  name: 'github-pages-preview',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = (req.url ?? '/').split('?')[0]
      if (path === '/' || !req.headers.accept?.includes('text/html')) return next()
      const found = [`dist${path}`, `dist${path}.html`].find((file) => existsSync(file) && statSync(file).isFile())
      res.statusCode = found ? 200 : 404
      if (found && !found.endsWith('.html')) return next()
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.end(readFileSync(found ?? 'dist/404.html'))
    })
  },
}

export default defineConfig(({ command, isPreview }) => ({
  // Project site on maertker14.github.io/glp1-company-reviews/
  base: '/glp1-company-reviews/',
  // Preview serves the prerendered files; dev keeps the SPA fallback.
  appType: command === 'serve' && !isPreview ? 'spa' : 'mpa',
  plugins: [react(), githubPagesPreview],
}))
