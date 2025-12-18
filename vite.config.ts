import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // خروجی build سازگار با Liara
  build: {
    outDir: "build",
    sourcemap: false
  },

  // alias استاندارد
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src")
    }
  }
});
