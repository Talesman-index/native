import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        villas: resolve(__dirname, 'villas.html'),
        'villa-detail': resolve(__dirname, 'villa-detail.html'),
      },
    },
  },
});
