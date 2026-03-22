import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'
import path from 'path'

export default defineConfig({
  integrations: [vue()],
  vite: {
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
  },
})