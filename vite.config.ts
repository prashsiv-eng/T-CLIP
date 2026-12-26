import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vitest/config'

/**
 * Enforces T-CLIP's "zero network calls" promise in production builds by injecting a
 * strict Content-Security-Policy. connect-src 'none' blocks fetch/XHR/WebSocket entirely.
 * Skipped in dev because Vite's HMR needs inline scripts and websockets.
 * (If you host T-CLIP, prefer sending the same policy as an HTTP header.)
 */
const strictCsp = (): Plugin => ({
  name: 't-clip-strict-csp',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      injectTo: 'head-prepend',
      attrs: {
        'http-equiv': 'Content-Security-Policy',
        content: [
          "default-src 'self'",
          "script-src 'self'",
          "style-src 'self' 'unsafe-inline'", // Emotion/MUI inject runtime styles
          "img-src 'self' data: blob:",
          "font-src 'self' data:",
          "connect-src 'none'",
          "object-src 'none'",
          "base-uri 'none'",
          "form-action 'none'",
        ].join('; '),
      },
    },
  ],
})

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), strictCsp()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
