import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { dedupe: ['vue'] },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.ts'],
    testTimeout: 20000,
    server: { deps: { inline: ['vueui-nova-kit'] } },
  },
})
