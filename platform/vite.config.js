import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  server: { host: "0.0.0.0" },
  preview: { host: "0.0.0.0" },
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        builder: resolve(import.meta.dirname, "builder.html"),
        infrastructure: resolve(import.meta.dirname, "infrastructure.html"),
        mobility: resolve(import.meta.dirname, "mobility.html"),
        vrmLab: resolve(import.meta.dirname, "vrm-lab.html")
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
