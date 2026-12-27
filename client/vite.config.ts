import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  server: {
    port: 3000,
    proxy: {
      // Set API_PORT if something else on your machine uses 3001.
      '/graphql': `http://localhost:${process.env.API_PORT ?? 3001}`,
    },
  },
});
