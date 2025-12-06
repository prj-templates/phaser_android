import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    minify: 'esbuild',  // 使用 esbuild 替代 terser，更快且内置
    sourcemap: false
  },
  server: {
    port: 3000
  }
});

