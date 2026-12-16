import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  build: {
    target: "es2022",
    outDir: "dist-eva",
    emptyOutDir: true,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      input: {
        evaStudio: resolve(import.meta.dirname, "eva-studio.html")
      },
      output: {
        manualChunks: {
          "three-core": ["three"],
          "three-controls": ["three/addons/controls/OrbitControls.js"],
          "three-vrm": ["@pixiv/three-vrm"]
        }
      }
    }
  }
});
