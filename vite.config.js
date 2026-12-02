import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [{
    name: 'project-page-directories',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (/^\/(?:work|making)\/[a-z0-9-]+\/(?:\?.*)?$/.test(request.url || '')) request.url = request.url.replace(/\/(?=\?|$)/, '/index.html');
        next();
      });
    },
  }],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
})
