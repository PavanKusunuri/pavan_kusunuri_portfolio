import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Guarantee a single React instance across all chunks
    dedupe: ["react", "react-dom", "react-dom/client"],
  },
  build: {
    target: "es2020",
    rollupOptions: {
      output: {
        // Stable vendor chunks cache well between deploys
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) {
            return "react-vendor";
          }
          if (/node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) {
            return "motion-vendor";
          }
          return "vendor";
        },
      },
    },
  },
});
