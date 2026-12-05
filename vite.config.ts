import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import designmode from "designmode/vite";
import path from "path";

export default defineConfig(({ command }) => ({
  root: path.resolve(import.meta.dirname, "playground"),
  publicDir: path.resolve(import.meta.dirname, "assets"),
  resolve: {
    alias: {
      "@kvest/design-system": path.resolve(import.meta.dirname, "src/index.ts"),
    },
  },
  plugins: [
    ...(command === "serve" ? [designmode()] : []),
    tailwindcss(),
    react(),
  ],
}));
