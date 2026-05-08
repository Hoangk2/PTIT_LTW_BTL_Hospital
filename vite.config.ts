import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@app": path.resolve(__dirname, "./src/app"),
      "@shared": path.resolve(__dirname, "./src/shared"),
      "@assets": path.resolve(__dirname, "./src/assets"),
    },
  },
  server: {
    port: 4200,
    open: true,
  },
  css: {
    modules: {
      generateScopedName(name, filename, css) {
        const file = path.basename(filename, path.extname(filename)).replace(".module", "");
        const hash = Buffer.from(`${filename}${name}`).toString("base64").slice(0, 5);
        return `${file}__${name}__${hash}`;
      },
    },
  },
});
