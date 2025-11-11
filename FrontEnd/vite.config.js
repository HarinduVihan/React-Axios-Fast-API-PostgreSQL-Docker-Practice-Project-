import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // Allow access from Docker container
    port: 5173,
    watch: {
      usePolling: true, // Fix for file change detection in Docker
      interval: 100, // Optional: tweak polling interval (ms)
    },
    hmr: {
      host: "localhost", // Or your host IP if accessing from another device
      port: 5173,
    },
  },
});
