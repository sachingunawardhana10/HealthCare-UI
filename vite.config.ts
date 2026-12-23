import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'


/*  https://vite.dev/config/  */

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,

    /* During development, forward /api request to the Spring boot backend */
  proxy:{
      '/api':'http://localhost:8080',
    },

  },
})