import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readdirSync } from 'node:fs';

const input = Object.fromEntries(
  readdirSync(__dirname)
    .filter((f) => f.endsWith('.html'))
    .map((f) => [f.replace('.html', ''), resolve(__dirname, f)]),
);

export default defineConfig({
  base: './',
  build: { rollupOptions: { input }, chunkSizeWarningLimit: 1200 },
  server: { host: true },
});
