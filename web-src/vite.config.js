import { defineConfig } from 'vite';
import htmlInject from 'vite-plugin-html-inject';

export default defineConfig({
  plugins: [htmlInject()],
  build: {
    outDir: '../',
    emptyOutDir: false, // CRITICAL: Prevent Vite from deleting web-src and .git in the parent directory!
  },
});
