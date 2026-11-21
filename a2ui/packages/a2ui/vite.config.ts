import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: { entry: 'src/index.ts', formats: ['es', 'cjs'], fileName: (f) => (f === 'es' ? 'index.js' : 'index.cjs') },
    sourcemap: true,
    emptyOutDir: true,
    rollupOptions: {
      external: (id) => id === 'vue' || id === 'vueui-nova-kit' || id.startsWith('vueui-nova-kit/') || id.startsWith('@iconify-icons/') || id.startsWith('@iconify/') || id.startsWith('@a2ui/'),
      output: { exports: 'named' },
    },
  },
})
