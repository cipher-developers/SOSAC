import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr"; // Import the SVGR plugin
import tailwindcss from "@tailwindcss/vite";
import path from "path"; // Import path module

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // 👈 Alias @ to /src
      "@generated": path.resolve(__dirname, "./generated"), // 👈 Alias generated to /src/generated
    },
  },
});
