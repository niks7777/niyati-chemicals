import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/", // ✅ REQUIRED FOR VERCEL

  root: path.resolve(import.meta.dirname, "client"), // frontend root

  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },

  build: {
    outDir: path.resolve(import.meta.dirname, "dist"), // ✅ MUST BE dist
    emptyOutDir: true,
  },
});
