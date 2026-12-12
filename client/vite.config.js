import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `vite build --mode pages` builds a static site for GitHub Pages: no server,
// the module data is written as JSON files next to the app (see src/api.js).
function staticModules() {
  return {
    name: 'static-modules',
    async generateBundle() {
      const { modules } = await import('../server/src/modules/index.js');
      const emit = (fileName, data) => this.emitFile({ type: 'asset', fileName, source: JSON.stringify(data) });
      emit('api/modules.json', modules.map(({ id, title, summary }) => ({ id, title, summary })));
      for (const mod of modules) emit(`api/modules/${mod.id}.json`, mod);
    },
  };
}

export default defineConfig(({ mode }) => ({
  // GitHub Pages serves the site under /<repo>/.
  base: mode === 'pages' ? '/codedutravail/' : '/',
  plugins: [react(), mode === 'pages' && staticModules()],
  server: {
    host: true, // listen on 0.0.0.0 so the dev server is reachable from outside the container
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
}));
