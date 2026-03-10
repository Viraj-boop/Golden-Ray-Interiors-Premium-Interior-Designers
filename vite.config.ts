import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0", // Replaced "::" with "0.0.0.0" for better cross-platform compatibility
    port: 8080,
    strictPort: true, // Ensures the app doesn't accidentally start on a different port
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      // Simplifies imports using the '@' prefix (e.g., '@/components/Button')
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false, // Set to true if you need to debug production builds
    minify: "esbuild",
  },
});