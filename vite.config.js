import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // react-spinkit reads this; react-scripts provided process.env, Vite does not.
  define: { 'process.env.REACT_SPINKIT_NO_STYLES': 'undefined' },
  // The app expects the Kwitter API on localhost:3000, so the dev server uses 3001.
  server: { port: 3001 },
  // The CSS minifier rejects an invalid selector in semantic-ui-css, which already ships minified.
  build: { outDir: 'build', cssMinify: false },
  test: { environment: 'jsdom', globals: true },
});
