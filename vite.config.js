import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath, URL } from 'node:url';

// `npm run build` creates a normal multi-file build in dist/.
// `npm run build:single` packs the whole app into dist-single/index.html,
// which opens straight from disk or from any static host.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';

  return {
    plugins: [react(), tailwindcss(), single && viteSingleFile()].filter(Boolean),
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      outDir: single ? 'dist-single' : 'dist',
      chunkSizeWarningLimit: 900,
    },
  };
});
