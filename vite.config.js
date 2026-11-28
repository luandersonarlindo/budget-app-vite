import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/budget-app-vite/" : "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Vitest: testes das funções puras (src/**/*.test.js), sem navegador.
  test: {
    include: ["src/**/*.test.js"],
    setupFiles: ["./src/test/setup.js"],
  },
}))