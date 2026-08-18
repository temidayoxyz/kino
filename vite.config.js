import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/kino/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        program: resolve(__dirname, 'program.html'),
        club: resolve(__dirname, 'club.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
