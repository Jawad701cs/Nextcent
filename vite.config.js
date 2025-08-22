import { defineConfig } from 'vite'
import path, { dirname } from 'path';
import { fileURLToPath, URL } from "url";
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@ui": path.resolve(__dirname, "./src/components/ui"),
      "@constants": path.resolve(__dirname, "./src/constants"),
      "@sections": path.resolve(__dirname, "./src/components/sections")
    }
  }
})
