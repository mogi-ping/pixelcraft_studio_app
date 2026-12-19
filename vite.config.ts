import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS
    ? '/pixelcraft_studio_app/'
    : '/',
  test: {
    environment: 'jsdom'
  }
});