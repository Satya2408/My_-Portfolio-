import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base so the build works when served from a subpath
  // (GitHub Pages project sites, preview folders, file://-adjacent hosts).
  base: './',
  build: {
    target: 'es2022',
    // three + postprocessing are large; split them out so the page shell and
    // content are parseable before the WebGL bundle lands.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', 'postprocessing'],
          // ScrollTrigger is a separate entry point from gsap core, so it has to
          // be named explicitly or it gets bundled into the app chunk and
          // invalidates the whole thing whenever app code changes.
          gsap: ['gsap', 'gsap/ScrollTrigger'],
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
});
