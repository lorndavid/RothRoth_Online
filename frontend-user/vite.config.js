import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],

  // Create absolute path aliases for cleaner imports
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  server: {
    port: 5173,
    // Expose the server to your local network for mobile device testing
    host: true,
    strictPort: true,
  },

  build: {
    // Suppress warnings for slightly larger luxury assets
    chunkSizeWarningLimit: 1000,

    // Optimize the final production build
    rollupOptions: {
      output: {
        // Separate third-party libraries into their own chunk for better browser caching
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "vendor";
          }
        },
      },
    },
  },
});
