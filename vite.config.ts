import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [
    {
      name: 'copy-static-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) {
          return;
        }
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) {
          return;
        }
        const staticFiles = ['styles.css', 'script.js'];
        for (const file of staticFiles) {
          const src = path.resolve(__dirname, file);
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, path.resolve(distDir, file));
          }
        }
        const imagesSrc = path.resolve(__dirname, 'images');
        const imagesDest = path.resolve(distDir, 'images');
        if (fs.existsSync(imagesSrc)) {
          fs.cpSync(imagesSrc, imagesDest, { recursive: true, force: true });
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
