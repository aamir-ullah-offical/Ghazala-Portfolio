import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
    dedupe: ["react", "react-dom"],
  },
  build: {
    target: "esnext",          // modern JS only — no legacy polyfills
    minify: "esbuild",
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Third-party stable chunks (hashed, long-lived cache)
        manualChunks(id) {
          if (id.includes("framer-motion"))           return "motion";
          if (id.includes("react-icons"))             return "icons";
          if (id.includes("react-dom") || id.includes("node_modules/react/")) return "vendor";
          if (id.includes("embla-carousel"))          return "carousel";
          if (id.includes("lucide-react"))            return "lucide";
        },
      },
    },
  },
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
});
